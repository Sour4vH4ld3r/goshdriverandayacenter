<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Enquiry Submitted Successfully | Ghosh Driver and Aya Center</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css" rel="stylesheet">
  <style>
    :root {
      --primary-color: #1e3a8a;
      --accent-color: #f97316;
      --success-color: #10b981;
      --dark-color: #1f2937;
      --light-color: #f3f4f6;
      --white: #ffffff;
      --shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
      --rounded: 8px;
      --transition: all 0.3s ease;
    }

    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: 'Poppins', sans-serif;
      background-color: var(--light-color);
      color: var(--dark-color);
      min-height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 20px;
    }

    .success-container {
      background-color: var(--white);
      border-radius: var(--rounded);
      box-shadow: var(--shadow);
      max-width: 600px;
      width: 100%;
      padding: 40px;
      text-align: center;
      animation: fadeInUp 0.5s ease-out;
    }

    .success-icon {
      font-size: 80px;
      color: var(--success-color);
      margin-bottom: 20px;
      animation: scaleIn 0.6s ease-out;
    }

    .success-title {
      font-size: 28px;
      color: var(--primary-color);
      margin-bottom: 16px;
      font-weight: 700;
    }

    .success-message {
      font-size: 16px;
      color: var(--dark-color);
      margin-bottom: 30px;
      line-height: 1.6;
    }

    .btn {
      display: inline-block;
      padding: 12px 24px;
      background-color: var(--accent-color);
      color: var(--white);
      font-size: 16px;
      font-weight: 500;
      text-decoration: none;
      border-radius: var(--rounded);
      transition: var(--transition);
      box-shadow: 0 4px 12px rgba(249, 115, 22, 0.2);
    }

    .btn:hover {
      background-color: #ea580c;
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(249, 115, 22, 0.3);
    }

    .btn-secondary {
      background-color: var(--primary-color);
      margin-left: 10px;
      box-shadow: 0 4px 12px rgba(30, 58, 138, 0.2);
    }

    .btn-secondary:hover {
      background-color: #1e40af;
      box-shadow: 0 6px 16px rgba(30, 58, 138, 0.3);
    }

    .company-logo {
      width: 80px;
      height: 80px;
      border-radius: 50%;
      margin: 0 auto 20px;
      overflow: hidden;
      border: 3px solid var(--primary-color);
    }

    .company-logo img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .contact-details {
      margin-top: 30px;
      padding-top: 20px;
      border-top: 1px solid rgba(0, 0, 0, 0.1);
      font-size: 14px;
      color: var(--dark-color);
    }

    .contact-details a {
      color: var(--primary-color);
      text-decoration: none;
      transition: var(--transition);
    }

    .contact-details a:hover {
      color: var(--accent-color);
    }

    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes scaleIn {
      from {
        transform: scale(0);
      }
      to {
        transform: scale(1);
      }
    }

    @media (max-width: 576px) {
      .success-container {
        padding: 30px 20px;
      }
      
      .success-icon {
        font-size: 60px;
      }
      
      .success-title {
        font-size: 24px;
      }
      
      .success-message {
        font-size: 15px;
      }
      
      .btn {
        display: block;
        margin-bottom: 10px;
      }
      
      .btn-secondary {
        margin-left: 0;
      }
    }

    .waving-hand {
      display: inline-block;
      animation: wave 1.5s infinite;
      transform-origin: 70% 70%;
    }

    @keyframes wave {
      0% { transform: rotate(0deg); }
      10% { transform: rotate(14deg); }
      20% { transform: rotate(-8deg); }
      30% { transform: rotate(14deg); }
      40% { transform: rotate(-4deg); }
      50% { transform: rotate(10deg); }
      60% { transform: rotate(0deg); }
      100% { transform: rotate(0deg); }
    }
  </style>
</head>
<body>
  <div class="success-container">
    <div class="company-logo">
      <img src="img/logo.png" alt="Ghosh Driver and Aya Center Logo">
    </div>
    <div class="success-icon">
      <i class="fas fa-check-circle"></i>
    </div>
    <h1 class="success-title">Thank You for Your Enquiry!</h1>
    <p class="success-message">
      Your request has been submitted successfully. We appreciate your interest in our services.
      Our team will review your enquiry and get back to you shortly. <span class="waving-hand">👋</span>
    </p>
    <div class="buttons">
      <a href="index.php" class="btn">Back to Home</a>
      <a href="index.php#services" class="btn btn-secondary">Our Services</a>
    </div>
    <div class="contact-details">
      <p>Have questions? Contact us directly:</p>
      <p><i class="fas fa-phone-alt"></i> <a href="tel:+918274935160">+91 82749 35160</a> / <a href="tel:+917439766651">+91 74397 66651</a> / <a href="tel:+916289446165">+91 6289446165</a> </p>
      <p><i class="fas fa-envelope"></i> <a href="mailto:sujitghosh1st@gmail.com">sujitghosh1st@gmail.com</a></p>
    </div>
  </div>
</body>
</html>
