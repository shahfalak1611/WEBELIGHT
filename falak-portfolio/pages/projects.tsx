import ProjectCard from '@/components/ProjectCard'

export default function Projects() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-24">
      <h2 className="text-3xl font-semibold text-white mb-12">
        Projects
      </h2>

      <div className="grid md:grid-cols-2 gap-8">
        <ProjectCard
          title="Gemini Clone"
          description="Recreated Gemini UI with responsive layout and smooth navigation."
          tech="ReactJS · JavaScript · CSS"
          link="https://github.com/shahfalak1611/Gemini-Clone-using-React.js"
        />

        <ProjectCard
          title="Encrypted Real-Time Chat App"
          description="Secure chat application with real-time messaging and encryption."
          tech="MERN · Socket.IO · JWT · MongoDB"
          link="https://github.com/shahfalak1611/Real-time-chat-application"
        />

        <ProjectCard
          title="Text To Speech Converter"
          description="Text-to-speech web tool using Web Speech API."
          tech="HTML · CSS · JavaScript"
          link="https://github.com/shahfalak1611/Text-To-Speech-Converter"
        />

        <ProjectCard
          title="Eventure (Ongoing)"
          description="College club event management system (team project)."
          tech="MERN Stack"
          link="#"
        />
      </div>
    </section>
  )
}
