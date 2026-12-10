
<?php

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require_once __DIR__ . "/../vendor/autoload.php";

function sendOrderEmail($orderNo, $name, $email, $phone, $address, $items, $total)
{
    try {
        $config = require __DIR__ . "/email_config.php";

        $mail = new PHPMailer(true);

        // Gmail SMTP settings
        $mail->isSMTP();
        $mail->Host = $config["host"];
        $mail->SMTPAuth = true;
        $mail->Username = $config["username"];
        $mail->Password = $config["password"];
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port = (int)$config["port"];
        $mail->CharSet = "UTF-8";
        $mail->Timeout = 20;

        // Temporary debugging in PHP error log
       $mail->SMTPDebug = 0;
        $mail->Debugoutput = "error_log";

        // Email sender and receiver
        $mail->setFrom(
            $config["from_email"],
            "Creme & Co Bakery"
        );

        $mail->addAddress($config["to_email"]);

        // Email content
        $mail->isHTML(true);
        $mail->Subject = "New Order - " . $orderNo;

        $body = "
            <h2>New Order Received!</h2>

            <p><b>Order Number:</b> " .
            htmlspecialchars($orderNo, ENT_QUOTES, "UTF-8") .
            "</p>

            <p><b>Customer:</b> " .
            htmlspecialchars($name, ENT_QUOTES, "UTF-8") .
            "</p>

            <p><b>Email:</b> " .
            htmlspecialchars($email, ENT_QUOTES, "UTF-8") .
            "</p>

            <p><b>Phone:</b> " .
            htmlspecialchars($phone, ENT_QUOTES, "UTF-8") .
            "</p>

            <p><b>Address:</b> " .
            nl2br(htmlspecialchars($address, ENT_QUOTES, "UTF-8")) .
            "</p>

            <h3>Products</h3>
            <ul>
        ";

        foreach ($items as $item) {
            $body .= "<li>" .
                htmlspecialchars($item["name"], ENT_QUOTES, "UTF-8") .
                " × " . (int)$item["quantity"] .
                " — Rs. " .
                number_format(
                    (float)$item["price"] * (int)$item["quantity"],
                    2
                ) .
                "</li>";
        }

        $body .= "
            </ul>
            <h3>Total: Rs. " .
            number_format((float)$total, 2) .
            "</h3>
        ";

        $mail->Body = $body;

        // Send email
        $mail->send();

        error_log("Order email sent successfully: " . $orderNo);

        return true;

    } catch (Throwable $e) {

        error_log(
            "Order email failed: " . $e->getMessage()
        );

        if (isset($mail) && $mail instanceof PHPMailer) {
            error_log("PHPMailer details: " . $mail->ErrorInfo);
        }

        return false;
    }
}
