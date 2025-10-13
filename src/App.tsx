import './App.css'

function App() {
  return (
    <div className="snap-y snap-proximity h-screen overflow-y-scroll scroll-smooth bg-yellow-300 text-gray-900 px-6 md:px-20 py-10 space-y-20 ">
      {/* Hero Section */}
      <section className="snap-center flex flex-col md:flex-row items-center md:items-start md:space-x-6 mt-3">
        {/* Decorative Glow */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-yellow-400 opacity-20 blur-3xl rounded-full"></div>
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-amber-500 opacity-10 blur-3xl rounded-full"></div>
        {/* Profile Image */}
        <img
          src={`${import.meta.env.BASE_URL}hitesh_dp.png`} // replace with your image path in public/
          alt="Hitesh Chowdary Suryadevara"
          className="w-40 h-40 md:w-56 md:h-56 ml-3 rounded-full shadow-lg object-cover"
        />

        {/* Intro Content */}
        <div className="mt-6 md:mt-0 space-y-4">
          <h1 className="text-3xl md:text-4xl font-bold">
            Hi, I’m <span className="text-blue-600">Hitesh</span>
          </h1>
          <p className=" text-black text-lg md:text-xl font-semibold leading-relaxed">
          I’m a developer with a Master’s in Data Science from UNT. 
          I enjoy building full-stack web and mobile applications, designing data pipelines, and 
          applying machine learning to real-world problems. I’m skilled in cloud technologies, 
          supported by certifications in AWS and Terraform, and have strong foundations in data 
          engineering with working knowledge of DevOps practices.
          </p>
          <div className='flex flex-row space-x-1'>
          <a
            href={`${import.meta.env.BASE_URL}Hitesh_resume_0825.pdf`}
            target="_blank"
            rel="noopener noreferrer"
            className="transform transition-transform duration-300 hover:scale-110 hover:-translate-y-1"
          >
            <img
              src={`${import.meta.env.BASE_URL}resume.png`}
              alt="Resume"
              className="w-12 h-13 md:w-12 md:h-13 "
            />
          </a>

          {/* Certifications */}
          <a
            href="https://www.credly.com/users/hitesh-chowdary-suryadevara/badges#credly"
            target="_blank"
            rel="noopener noreferrer"
            className="transform transition-transform duration-300 hover:scale-110 hover:-translate-y-1"
          >
            <img
              src={`${import.meta.env.BASE_URL}certifications.webp`}
              alt="Certifications"
              className="w-12 h-12 md:w-13 md:h-13 "
            />
          </a>
          
          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/hitesh-chowdary-suryadevara/"
            target="_blank"
            rel="noopener noreferrer"
            className="transform transition-transform duration-300 hover:scale-110 hover:-translate-y-1"
          >
            <img
              src={`${import.meta.env.BASE_URL}linkedin.png`}
              alt="LinkedIn"
              className="w-12 h-12 md:w-12 md:h-12 object-cover"
            />
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/hiteshsurya17"
            target="_blank"
            rel="noopener noreferrer"
            className="transform transition-transform duration-300 hover:scale-110 hover:-translate-y-1"
          >
            <img
              src={`${import.meta.env.BASE_URL}github.webp`}
              alt="GitHub"
              className="w-27 h-12 md:w-27 md:h-13 object-cover"
            />
          </a>
          </div>

        </div>
      </section>

      {/* Projects Section */}
<section className="snap-start mt-16 space-y-12">
  {/* Header */}
  <div className="text-center mb-8">
    <h2 className="text-5xl font-extrabold text-gray-900 drop-shadow-sm">
      <span className="bg-gradient-to-r from-amber-600 to-yellow-700 bg-clip-text text-transparent">
        My Works
      </span>
    </h2>
    <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-amber-500 mx-auto rounded-full mt-4 shadow-md"></div>
  </div>

  {/* Projects */}
  <div className="flex flex-col space-y-8">
    {/* Project 1 — ShiftGenie */}
    <div className="snap-center flex flex-col md:flex-row items-center md:items-start md:space-x-6 bg-amber-50 p-6 md:p-8 rounded-2xl shadow-lg hover:shadow-yellow-300/40 transition-all duration-300">
      {/* Image */}
      <div className="flex flex-col md:mt-12 items-center md:w-2/7 space-y-3">
        <img src={`${import.meta.env.BASE_URL}ShiftGenieLogo_tilted.png`} alt="ShiftGenie" className="w-48 h-auto object-contain transition-transform duration-300 hover:scale-105" />
        <div className="flex space-x-4">
          <a href="https://play.google.com/store/apps/details?id=com.hitesh.ShiftGenieApp&hl=en_US" target="_blank" rel="noopener noreferrer">
            <img src={`${import.meta.env.BASE_URL}playstore.svg`} alt="Play Store" className="w-12 h-12 transition-transform duration-300 hover:scale-110" />
          </a>
          <a href="https://apps.apple.com/us/app/shiftgenie/id6751147756" target="_blank" rel="noopener noreferrer">
            <img src={`${import.meta.env.BASE_URL}appstore.webp`} alt="App Store" className="w-12 h-12 transition-transform duration-300 hover:scale-110" />
          </a>
        </div>
      </div>

      {/* Text */}
  <div className="md:w-5/7 text-gray-900 space-y-3">
    <h3 className="text-3xl md:text-4xl font-extrabold">
      ShiftGenie — Smart Shift Management ✨
    </h3>
    <p className="text-lg md:text-xl font-semibold leading-relaxed">
      Full-stack mobile app built with <span className="text-amber-700">React Native</span> (frontend) and <span className="text-amber-700">FastAPI + PostgreSQL</span> (backend). Simplifies workforce scheduling for small to medium organizations with secure authentication, role-based access, automated shift handling, and real-time push notifications.
    </p>
    <ul className="list-disc pl-5 space-y-1 text-gray-800 font-semibold text-sm md:text-base">
      <li>JWT authentication & password hashing for secure login</li>
      <li>PostgreSQL relational schema design for structured data</li>
      <li>RESTful APIs implemented with FastAPI for shift & user management</li>
      <li>Real-time push notifications for shift updates using Expo</li>
      <li>Phone number login and OTP verification via Twilio Verify API</li>
      <li>End-to-end full-stack skills demonstrated (frontend + backend + DB + API + notifications)</li>
      <li>Security-first approach: encrypted passwords, safe key storage, robust user authentication</li>
      <li>Supports multi-location management: create/repeat shifts, assign location managers, track schedules across stores</li>
    </ul>
    
  </div>
</div>

    {/* Project 2 — DFW Delay Predictor */}
    <div className="snap-center flex flex-col md:flex-row-reverse items-center md:items-start md:space-x-6 md:space-x-reverse bg-amber-50 p-6 md:p-8 rounded-2xl shadow-lg hover:shadow-yellow-300/40 transition-all duration-300">
      {/* Image */}
      <div className="flex flex-col items-center md:w-1/3 md:mt-6 space-y-3">
        <img src={`${import.meta.env.BASE_URL}dfw_fd.webp`} alt="DFW Flight Delay System" className="w-72 h-44 md:w-80 md:h-52 rounded-xl shadow-sm transition-transform duration-300 hover:scale-105" />
        <img src={`${import.meta.env.BASE_URL}pred-stats.webp`} alt="Prediction Stats" className="hidden md:block w-72 h-44 md:w-80 md:h-52  rounded-xl shadow-sm transition-transform duration-300 hover:scale-105" />
      </div>

      {/* Text */}
  <div className="md:w-2/3 text-gray-900 space-y-3">
    <div className="flex items-center space-x-2 ">
      <h3 className="text-3xl md:text-4xl font-extrabold w-2/3 md:w-auto">
        DFW Flight Delay Prediction ✈️
      </h3>
      <a href="https://medium.com/@suryadevarahitesh170/predicting-the-unpredictable-my-attempt-at-forecasting-dfw-flight-delays-with-machine-learning-a22cde9c5cba" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transition duration-300">
        <img src={`${import.meta.env.BASE_URL}blog.png`} alt="Blog" className="w-10 h-10 md:w-9 md:h-9" />
      </a>
    </div>
    
    <a href="https://hiteshdfwdelaysense.pythonanywhere.com/" target="_blank" rel="noopener noreferrer" className="flex items-center text-base font-semibold text-blue-700 hover:text-blue-900 underline mb-1">
      <img src={`${import.meta.env.BASE_URL}link.png`} alt="Link" className="w-5 h-5 mr-1" /> hiteshdfwdelaysense.com
    </a>

    <p className="text-lg md:text-xl font-semibold leading-relaxed">
      End-to-end predictive analytics system for forecasting flight delays at DFW Airport using <span className="text-amber-700">machine learning, weather data, and flight schedules</span>. 
      Built with <span className="text-amber-700">AWS S3, EMR Spark, Athena</span>, <span className="text-amber-700">Flask</span>, and <span className="text-amber-700">XGBoost ML models</span>.
    </p>

    <ul className="list-disc pl-5 space-y-1 text-gray-800 font-semibold text-sm md:text-base">
      <li>Daily scraping of DFW flight schedules + fetching next-day weather forecasts via OpenWeather API</li>
      <li>Data pipelines for ETL using <span className="text-amber-700">S3, EMR Spark & Athena</span></li>
      <li>RESTful APIs with <span className="text-amber-700">Flask</span> for delivering predictions to the frontend</li>
      <li>ML classification models to predict delays (70–80% accuracy for weather-related delays)</li>
      <li>Real-time, interactive dashboard with flight search & performance tracking</li>
      <li>Full-stack development: frontend, backend, database, ML integration, cloud deployment</li>
    </ul>

    <p className="text-gray-700 text-sm md:text-base">
      While flight delays are complex and influenced by many unpredictable factors, this project demonstrates my ability to tackle real-world problems end-to-end — from collecting and cleaning messy data, building cloud infrastructure, training ML models, to deploying a functional web app.
    </p>
  </div>
</div>
  </div>
</section>






      {/* Contact Section */}
      <section className="snap-center mt-20 bg-gradient-to-br from-amber-100 via-yellow-200 to-amber-300 py-16 rounded-3xl shadow-xl relative overflow-hidden">
        {/* Decorative Glow */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-yellow-400 opacity-20 blur-3xl rounded-full"></div>
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-amber-500 opacity-10 blur-3xl rounded-full"></div>

        {/* Heading */}
        <h2 className="text-5xl font-poppins font-extrabold text-center text-gray-900 mb-4 drop-shadow-sm">
          Let’s Connect ✨
        </h2>
        <div className="w-24 h-1 bg-yellow-600 mx-auto rounded-full mb-10"></div>

        <div className="max-w-2xl mx-auto text-center space-y-8 px-6 relative z-10">
          {/* Intro Text */}
          <p className="text-xl text-gray-900 font-semibold leading-relaxed">
            Have an exciting idea, project, or just want to say hi?  
            I’d love to hear from you — reach out and let’s make something great together.
          </p>

          {/* Email Section */}
          <div className="flex items-center justify-center space-x-3 pt-2">
            <img
              src={`${import.meta.env.BASE_URL}email.png`}
              alt="Email"
              className="w-11 h-11 drop-shadow-md hover:scale-110 transition-transform duration-300"
            />
            <a
              href="mailto:hiteshsuryadevara170@gmail.com"
              className="text-gray-900 font-bold text-lg underline decoration-yellow-600 hover:text-yellow-800 transition-all"
            >
              hiteshsuryadevara170@gmail.com
            </a>
          </div>

          {/* Contact Form */}
          <form
            action="mailto:hiteshsuryadevara170@gmail.com"
            method="POST"
            className="bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-lg space-y-5 text-left border border-yellow-300 hover:shadow-yellow-300/40 transition-all duration-300"
          >
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              className="w-full px-4 py-3 border border-yellow-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500 text-gray-900 font-semibold placeholder-gray-500"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              className="w-full px-4 py-3 border border-yellow-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500 text-gray-900 font-semibold placeholder-gray-500"
              required
            />
            <textarea
              name="message"
              rows={4}
              placeholder="Your Message"
              className="w-full px-4 py-3 border border-yellow-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500 text-gray-900 font-semibold placeholder-gray-500"
              required
            ></textarea>

            <div className="text-center">
              <button
                type="submit"
                className="bg-yellow-500 text-black font-bold px-8 py-3 rounded-xl shadow-md hover:bg-yellow-600 hover:shadow-yellow-400/60 hover:scale-105 transition-transform duration-300"
              >
                Send Message 🚀
              </button>
            </div>
          </form>
        </div>
      </section>





    </div>
  )
}

export default App
