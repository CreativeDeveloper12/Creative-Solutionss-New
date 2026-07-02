export const metadata = {
  title: 'Digital Marketing Agency in the USA | Creative Solutionss',
  description: 'Creative Solutionss provides SEO, social media, PPC, content marketing, web design, PR, and online reputation management for growing businesses.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, user-scalable=no, initial-scale=1.0" />
        <link rel="shortcut icon" href="https://creativesolutionss.com/assets/images/aviator.webp" type="image/x-icon" />
        <link rel="stylesheet" href="https://creativesolutionss.com/assets/css/animate.css" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.8/css/bootstrap.min.css" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.9.0/slick.min.css" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.9.0/slick-theme.min.css" />
        <link href="https://creativesolutionss.com/assets/fonts/boxicons/boxicons.css" rel="stylesheet" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/fancybox/3.5.7/jquery.fancybox.min.css" />
        <link rel="stylesheet" href="https://creativesolutionss.com/assets/css/style.css?v=1.4" />
        <link rel="stylesheet" href="https://creativesolutionss.com/assets/css/responsive.css" />
        <link rel="preload" as="image" href="https://creativesolutionss.com/assets/images/banner_img.webp" />
      </head>
      <body>{children}</body>
    </html>
  );
}
