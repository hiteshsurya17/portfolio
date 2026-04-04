import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-yellow-300 text-gray-900 px-6 md:px-20 py-10 space-y-20">
      {/* Hero Section */}
      <section className="relative flex flex-col md:flex-row items-center md:items-start md:space-x-6 mt-3">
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
<section className="mt-12 sm:mt-16 space-y-10 sm:space-y-12 max-w-6xl mx-auto w-full min-w-0">
  {/* Header */}
  <div className="text-center mb-6 sm:mb-8">
    <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 drop-shadow-sm">
      <span className="bg-gradient-to-r from-amber-600 to-yellow-700 bg-clip-text text-transparent">
        My Works
      </span>
    </h2>
    <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-amber-500 mx-auto rounded-full mt-4 shadow-md"></div>
  </div>

  {/* Projects */}
  <div className="flex flex-col space-y-8">
    {/* Project — GeoJSON Editor */}
    <div className="flex flex-col md:flex-row-reverse items-stretch md:items-start gap-6 md:gap-8 bg-amber-50 p-5 sm:p-6 md:p-8 rounded-2xl shadow-lg hover:shadow-yellow-300/40 transition-all duration-300 w-full min-w-0">
      {/* Wide screenshot: contained column */}
      <div className="flex flex-col items-stretch w-full md:w-[42%] md:max-w-xl shrink-0 min-w-0">
        <div className="rounded-xl overflow-hidden bg-gradient-to-b from-slate-100/90 to-amber-100/40 border border-amber-200/60 shadow-inner w-full flex items-center justify-center p-2 sm:p-3">
          <img
            src={`${import.meta.env.BASE_URL}Geojson.png`}
            alt="GeoJSON Editor — map and JSON editing interface"
            className="w-full max-w-full h-auto max-h-[14rem] sm:max-h-[16rem] md:max-h-[18rem] object-contain object-center"
          />
        </div>
        <a
          href="https://geojsoneditor.com"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 flex items-center justify-center md:justify-start gap-1.5 text-base font-semibold text-blue-700 hover:text-blue-900 underline"
        >
          <img src={`${import.meta.env.BASE_URL}link.png`} alt="" className="w-5 h-5 shrink-0" aria-hidden />
          geojsoneditor.com
        </a>
      </div>

      <div className="md:flex-1 text-gray-900 space-y-3 min-w-0">
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold leading-tight">
          GeoJSON Editor — Dev GIS tool 🗺️
        </h3>
        <p className="text-base sm:text-lg md:text-xl font-semibold leading-relaxed">
          Browser-based editor for creating, editing, and validating <span className="text-amber-700">GeoJSON</span> on an interactive map.
          Built for developers and analysts who need quick geometry edits without a heavy desktop GIS stack.
        </p>
        <ul className="list-disc pl-5 space-y-1 text-gray-800 font-semibold text-sm sm:text-base">
          <li>Interactive map + JSON editing workflow</li>
          <li>Draw, tweak, and inspect geometries with instant visual feedback</li>
          <li>Lightweight web app focused on developer productivity</li>
        </ul>
      </div>
    </div>

    {/* Project — ShiftGenie */}
    <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8 bg-amber-50 p-5 sm:p-6 md:p-8 rounded-2xl shadow-lg hover:shadow-yellow-300/40 transition-all duration-300 w-full min-w-0">
      {/* Image */}
      <div className="flex flex-col md:mt-8 items-center md:w-[28%] shrink-0 space-y-3 w-full min-w-0">
        <img src={`${import.meta.env.BASE_URL}ShiftGenieLogo_tilted.png`} alt="ShiftGenie" className="w-40 sm:w-48 max-w-full h-auto object-contain transition-transform duration-300 hover:scale-105" />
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
  <div className="md:flex-1 text-gray-900 space-y-3 min-w-0">
    <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold leading-tight">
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

    {/* Project — DFW Delay Predictor */}
    <div className="flex flex-col md:flex-row-reverse items-center md:items-start gap-6 md:gap-8 bg-amber-50 p-5 sm:p-6 md:p-8 rounded-2xl shadow-lg hover:shadow-yellow-300/40 transition-all duration-300 w-full min-w-0">
      {/* Image */}
      <div className="flex flex-col items-center md:w-1/3 md:mt-4 space-y-3 w-full min-w-0 shrink-0">
        <img src={`${import.meta.env.BASE_URL}dfw_fd.webp`} alt="DFW Flight Delay System" className="w-full max-w-xs sm:max-w-sm md:max-w-md h-auto aspect-video object-cover rounded-xl shadow-sm transition-transform duration-300 hover:scale-105" />
        <img src={`${import.meta.env.BASE_URL}pred-stats.webp`} alt="Prediction Stats" className="hidden md:block w-full max-w-md h-auto aspect-video object-cover rounded-xl shadow-sm transition-transform duration-300 hover:scale-105" />
      </div>

      {/* Text */}
  <div className="md:flex-1 text-gray-900 space-y-3 min-w-0 w-full">
    <div className="flex flex-wrap items-center gap-2">
      <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold leading-tight">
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
      Predictive system for DFW flight delays using <span className="text-amber-700">ML, weather, and schedule data</span>, with <span className="text-amber-700">S3, EMR Spark, Athena</span>, <span className="text-amber-700">Flask</span>, and <span className="text-amber-700">XGBoost</span>.
    </p>

    <ul className="list-disc pl-5 space-y-1 text-gray-800 font-semibold text-sm md:text-base">
      <li>Daily scraping of DFW schedules + next-day weather via OpenWeather API</li>
      <li>ETL pipelines on <span className="text-amber-700">S3, EMR Spark & Athena</span></li>
      <li><span className="text-amber-700">XGBoost</span> models for delay prediction (70–80% accuracy on weather-related delays)</li>
      <li>Interactive dashboard with flight search and performance tracking</li>
    </ul>
  </div>
</div>
  </div>
</section>

    </div>
  )
}

export default App
