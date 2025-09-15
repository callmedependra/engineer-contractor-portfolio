// import { Helmet } from 'react-helmet-async'

// export default function About() {
//   return (
//     <div className="space-y-6">
//       <Helmet><title>About | Engineer & Contractor</title></Helmet>
//       <h1 className="text-2xl font-bold">About Us</h1>
//       <p>We are a Nepal-based engineering & contracting team delivering residential, commercial, and infrastructure projects with a focus on quality, safety, and on-time delivery.</p>
//       <ul className="list-disc pl-6 space-y-2">
//         <li>10+ years of experience</li>
//         <li>Licensed engineers & certified supervisors</li>
//         <li>Transparent progress tracking & reporting</li>
//       </ul>
//     </div>
//   )
// }

import { Helmet } from "react-helmet-async";

export default function About() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <Helmet>
        <title>About | Engineer & Contractor</title>
        <meta
          name="description"
          content="Learn more about our engineering and contracting services."
        />
      </Helmet>

      <h1 className="text-3xl font-bold mb-4">About Us</h1>
      <p className="text-gray-700 leading-relaxed">
        We are a dedicated engineering and contracting firm, delivering quality
        projects on time and within budget. Our mission is to provide reliable
        and innovative solutions for construction and development.
      </p>
    </div>
  );
}

//profile picture change 
//