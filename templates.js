// templates.js

// subjects pool
const subjects = [
  "Exploring a potential collaboration?",
  "Helping your team with backend development",
  "Can I assist with your next project?",
  "Quick idea to improve efficiency 🚀",
  "Are you open to a part-time collaboration?",
  "Freelance backend developer availability",
];

// bodies pool
const bodies = [
  `Hi {{name}},  

I came across your company and liked the work you’re doing.  
I specialize in backend development and can help with things like API integrations, automation, and improving system performance.  

If you're open, I’d be glad to share how I can support your team part-time.  

Best,  
Vishal  
`,

  `Hello {{name}},  

I hope this email finds you well.  
I help teams by building reliable backend systems that make projects run smoothly.  

If there’s any backend work where I can contribute, I’d be glad to assist. And if you ever need help beyond backend (design, frontend, or DevOps), I can connect you with reliable people from my network.  

Would you be open to a quick chat?  

Thanks,  
Vishal  
`,

  `Hi {{name}},  

I’m reaching out to see if I could support your team part-time.  
My focus is backend development, where I’ve worked on projects involving automation, APIs, and databases.  

If you have an upcoming requirement, I’d love to assist. And if you need other services, I can also connect you with trusted professionals in my network.  

Best regards,  
Vishal  
`,

  `Hello {{name}},  

I work with companies to create backend solutions that save time and improve efficiency — from APIs to automations.  
I’m available for part-time collaboration and open to exploring how I can help your team.  

Would you be interested in discussing?  

Cheers,  
Vishal  
`,

  `Hi {{name}},  

Just wanted to drop a quick note — I help teams with backend development and APIs.  
If you ever require additional skills beyond backend, I can also connect you with trusted professionals in my network.  

If you’re open to part-time contributors, I’d love to connect.  

Warm regards,  
Vishal  
`,

  `Hi {{name}},  

I’m a freelance backend developer and enjoy supporting teams that need reliable backend help without the overhead of a full-time hire.  

Happy to discuss how I could help with your projects — or even connect you to others in my network if you need services beyond backend.  

Best,  
Vishal  
`,
];

// helper: pick random subject and body
function getRandomTemplate() {
  const subject = subjects[Math.floor(Math.random() * subjects.length)];
  const body = bodies[Math.floor(Math.random() * bodies.length)];
  return { subject, body };
}

module.exports = { getRandomTemplate };
