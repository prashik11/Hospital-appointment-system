const clinicWhatsApp = "https://wa.me/917218979098?text=Hello%20Shree%20Pharma%20and%20Clinic";
const clinicInstagram = "https://www.instagram.com/shreepharmaclinic/";
const clinicLocation = "https://www.google.com/maps/place/SHREE+PHARMA+AND+CLINIC/@18.2994796,74.7504706,919m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3bc371df63af7187:0x3ae93cf2ff0cfcd0!8m2!3d18.2994796!4d74.7530455!16s%2Fg%2F11zcsqv8dz?entry=ttu&g_ep=EgoyMDI2MTIxNS4wIKXMDSoASAFQAw%3D%3D";

function SocialIcon({ name }) {
  if (name === "WhatsApp") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
        <path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.15 1.6 5.95L.05 24l6.27-1.64a11.9 11.9 0 0 0 5.76 1.47h.01c6.58 0 11.93-5.35 11.94-11.93a11.86 11.86 0 0 0-3.51-8.42Zm-8.43 18.32h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.72.97.99-3.63-.24-.37a9.88 9.88 0 1 1 8.38 4.62Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.77-1.64-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.08-.15-.67-1.62-.92-2.21-.24-.58-.48-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.71.63.72.23 1.37.2 1.89.12.58-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
      </svg>
    );
  }

  if (name === "Facebook") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
        <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07c0 6.02 4.39 11 10.13 11.93v-8.44H7.08v-3.49h3.05V9.4c0-3.03 1.79-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.96h-1.51c-1.49 0-1.95.93-1.95 1.88v2.26h3.32l-.53 3.49h-2.79V24C19.61 23.07 24 18.09 24 12.07Z" />
      </svg>
    );
  }

  if (name === "Instagram") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
        <path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm0 2A3.8 3.8 0 0 0 4 7.8v8.4A3.8 3.8 0 0 0 7.8 20h8.4a3.8 3.8 0 0 0 3.8-3.8V7.8A3.8 3.8 0 0 0 16.2 4H7.8Zm4.2 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.25-3.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
      <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.61L5.4 22H2.25l7.25-8.29L1.8 2h6.4l4.43 6.95L18.9 2Zm-1.1 18h1.73L7.27 3.9H5.42L17.8 20Z" />
    </svg>
  );
}

function Footer() {
  const shareUrl = encodeURIComponent(window.location.origin);
  const shareText = encodeURIComponent("Shree Pharma and Clinic — quality healthcare for you and your family.");
  const shareOptions = [
    { name: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}` },
    { name: "X", href: `https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}` },
  ];
  return (
    <footer id="contact" className="bg-gray-900 py-10 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <img src="/logo.svg" alt="" className="h-12 w-12 rounded-full" />
              <h3 className="text-xl font-bold">Shree Pharma and Clinic</h3>
            </div>

            <p className="mt-3 text-gray-400">
              Quality healthcare for you and your family.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Contact</h3>

            <p className="mt-3 text-gray-400">Phone: +91 7218979098</p>

            <p className="text-gray-400">Email: shreeclinic6210@gmail.com</p>
          </div>

          <div>
            <h3 className="font-semibold">Address</h3>

            <p className="mt-3 text-gray-400">
              Shree Pharma and Clinic
              <br />
              Bhigwan MH, India
            </p>
            <a
              href={clinicLocation}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex text-sm font-semibold text-blue-300 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Get directions <span aria-hidden="true" className="ml-1">↗</span>
            </a>
          </div>

          <div>
            <h3 className="font-semibold">Connect &amp; share</h3>
            <p className="mt-3 text-sm text-gray-400">
              Contact us on WhatsApp, follow us on Instagram, or share our website.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={clinicWhatsApp}
                target="_blank"
                rel="noreferrer"
                aria-label="Chat with Shree Pharma and Clinic on WhatsApp"
                title="Chat on WhatsApp"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-gray-200 transition hover:bg-green-600 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <SocialIcon name="WhatsApp" />
              </a>
              <a
                href={clinicInstagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Follow Shree Pharma and Clinic on Instagram"
                title="Follow on Instagram"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-gray-200 transition hover:bg-fuchsia-600 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <SocialIcon name="Instagram" />
              </a>
              {shareOptions.map(({ name, href }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Share Shree Pharma and Clinic on ${name}`}
                  title={`Share on ${name}`}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-gray-200 transition hover:bg-blue-600 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <SocialIcon name={name} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-700 pt-6 text-center text-sm text-gray-500">
          © 2026 Shree Pharma and Clinic. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
