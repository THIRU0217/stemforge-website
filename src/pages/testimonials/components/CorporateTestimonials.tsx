const partners = [
  { name: "Google for Education", icon: "ri-google-fill" },
  { name: "Microsoft Education", icon: "ri-microsoft-fill" },
  { name: "AWS Educate", icon: "ri-amazon-fill" },
  { name: "NVIDIA Deep Learning", icon: "ri-cpu-line" },
  { name: "Autodesk", icon: "ri-box-3-line" },
  { name: "Arduino", icon: "ri-settings-3-line" },
  { name: "Raspberry Pi", icon: "ri-cpu-line" },
  { name: "Blynk", icon: "ri-wifi-line" },
  { name: "ARM Microcontrollers", icon: "ri-cpu-line" },
  { name: "ESP8266 / ESP32", icon: "ri-wifi-line" },
  { name: "Tinkercad", icon: "ri-box-3-line" },
  { name: "MATLAB", icon: "ri-bar-chart-box-line" },
  { name: "Proteus", icon: "ri-cpu-line" },
  { name: "Open AI", icon: "ri-message-3-line" },
  { name: "Google Gemini", icon: "ri-sparkling-line" },
  { name: "Claude", icon: "ri-message-3-line" },
  { name: "LLM", icon: "ri-brain-line" },
  { name: "AI Agents", icon: "ri-robot-2-line" },
  { name: "RAG", icon: "ri-database-2-line" },
  { name: "MLOps", icon: "ri-server-line" },
  { name: "ML", icon: "ri-brain-line" },
  { name: "Database", icon: "ri-database-line" },
  { name: "Fullstack", icon: "ri-stack-line" },
  { name: "Robotics", icon: "ri-robot-2-line" },
];

export default function CorporateTestimonials() {
  return (
    <section className="section border-t border-line bg-white">
      <div className="wrap">
        <div className="mb-10 text-center">
          <h2 className="h2 mb-3">Technology Ecosystem</h2>
          <p className="text-slate">Powered by industry-leading technology platforms</p>
        </div>

        <ul className="mx-auto flex max-w-5xl flex-wrap justify-center gap-3">
          {partners.map((partner) => (
            <li key={partner.name} className="card-lift flex items-center gap-2.5 rounded-full border border-line bg-paper py-2 pl-2 pr-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-spark">
                <i className={`${partner.icon} text-lg`} aria-hidden="true"></i>
              </span>
              <span className="text-sm font-semibold">{partner.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
