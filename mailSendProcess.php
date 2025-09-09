<?php
include('smtp/PHPMailerAutoload.php');

// Check if form data is received

//   print_r($_POST);
//     exit();

if(isset($_POST['name']) &&  isset($_POST['phone']) && isset($_POST['service']) && isset($_POST['message'])) {
    $name = $_POST['name'];
    $phone = $_POST['phone'];
    $service = $_POST['service'];
    $message = $_POST['message'];
    
    // Email content
    $subject = "New Enquiry from $name - $service Service";
    $html = "
        <html>
        <head>
            <title>New Contact Form Submission</title>
        </head>
        <body>
            <h2>New Enquiry Details</h2>
            <p><strong>Name:</strong> $name</p>
            <p><strong>Phone:</strong> $phone</p>
            <p><strong>Service Required:</strong> $service</p>
            <p><strong>Message:</strong> $message</p>
        </body>
        </html>
    ";
    
    // Send email
    $result = smtp_mailer('sujitghosh1st@gmail.com', $subject, $html);
   
    // Return response
    if($result == 'Sent') {
        // echo json_encode(['status' => 'success', 'message' => 'Thank you for your enquiry! We will contact you shortly.']);
        header("location:enquirySubmited.php");
    } else {
        echo json_encode(['status' => 'error', 'message' => 'Failed to send email. Please try again later.']);
    }
} else {
 
    echo json_encode(['status' => 'error', 'message' => 'Missing required fields']);
}

// Email sending function
function smtp_mailer($to, $subject, $msg){
	$mail = new PHPMailer(); 
	$mail->IsSMTP(); 
	$mail->SMTPAuth = true; 
	$mail->SMTPSecure = 'tls'; 
	$mail->Host = "smtp.gmail.com";
	$mail->Port = 587; 
	$mail->IsHTML(true);
	$mail->CharSet = 'UTF-8';
	//$mail->SMTPDebug = 2; 
	$mail->Username = "sujitghosh1st@gmail.com";
	// $mail->Password = "ljhl uuzm konq howk";
    $mail->Password = "ubrd ksyn kaks linz";
	$mail->SetFrom("sujitghosh1st@gmail.com");
	$mail->Subject = $subject;
	$mail->Body = $msg;
	$mail->AddAddress($to);
	$mail->SMTPOptions=array('ssl'=>array(
		'verify_peer'=>false,
		'verify_peer_name'=>false,
		'allow_self_signed'=>false
	));
	if(!$mail->Send()){
		return $mail->ErrorInfo;
	}else{
		return 'Sent';
	}
}
?>