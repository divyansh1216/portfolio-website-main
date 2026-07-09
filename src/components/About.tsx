import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Globe, Code, Lightning, Rocket, Database, GitBranch, Cube, Terminal, ShieldCheck, Briefcase, GraduationCap } from 'phosphor-react';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);

  const skills = [
    { icon: Code, name: 'JavaScript', level: 92 },
    { icon: Code, name: 'TypeScript', level: 90 },
    { icon: Terminal, name: 'Python', level: 82 },
    { icon: Globe, name: 'HTML5/CSS3', level: 92 },
    { icon: Globe, name: 'React.js', level: 92 },
    { icon: Rocket, name: 'Next.js', level: 88 },
    { icon: Terminal, name: 'Node.js/Express.js', level: 88 },
    { icon: Rocket, name: 'Django', level: 80 },
    { icon: Lightning, name: 'GraphQL APIs', level: 86 },
    { icon: Lightning, name: 'REST APIs', level: 88 },
    { icon: Cube, name: 'TypeORM/Prisma', level: 84 },
    { icon: Cube, name: 'Ant Design', level: 84 },
    { icon: Database, name: 'PostgreSQL/MySQL', level: 87 },
    { icon: Database, name: 'SQL', level: 86 },
    { icon: ShieldCheck, name: 'JWT/RBAC', level: 84 },
    { icon: Briefcase, name: 'ERP/CRM Systems', level: 88 },
    { icon: GitBranch, name: 'Git/GitHub/GitLab', level: 89 },
    { icon: Cube, name: 'Docker/Postman/VS Code', level: 82 },
  ];

  const experiences = [
    {
      role: 'Software Developer',
      company: 'Durable Medical Equipments Pvt. Ltd.',
      period: 'Sept 2023 - Present',
      location: 'Udaipur, Rajasthan',
      points: [
        'Developed and customized ERP software modules for enterprise clients.',
        'Built GraphQL APIs and scalable full-stack applications using Next.js, Node.js, TypeScript, and TypeORM.',
        'Optimized PostgreSQL database design and queries for improved performance.',
        'Contributed to HRM and CRM modules for enterprise business solutions.'
      ]
    },
    {
      role: 'Software Developer Intern',
      company: 'CodePlanet Technologies Pvt. Ltd.',
      period: 'Dec 2022 - Aug 2023',
      location: 'Jaipur, Rajasthan',
      points: [
        'Developed backend applications using Django and Python.',
        'Built responsive user interfaces using React.js.',
        'Created REST APIs and integrated frontend with backend services.',
        'Worked with relational databases throughout the software development lifecycle.'
      ]
    }
  ];

  const education = [
    {
      degree: 'Master of Computer Applications (MCA)',
      school: 'Bangalore City University, Bangalore, Karnataka',
      period: '2021 - 2023'
    },
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      school: 'Mohanlal Sukhadia University, Udaipur, Rajasthan',
      period: '2018 - 2021'
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(imageRef.current, {
        x: -100,
        opacity: 0,
        filter: "blur(10px)",
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "bottom 20%"
        }
      });

      gsap.from(contentRef.current?.children || [], {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: contentRef.current,
          start: "top 80%"
        }
      });

      gsap.from(skillsRef.current?.children || [], {
        y: 30,
        opacity: 0,
        scale: 0.9,
        duration: 0.6,
        stagger: 0.1,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: skillsRef.current,
          start: "top 85%"
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 px-6 relative overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div ref={imageRef} className="relative">
            <div className="relative w-80 h-80 mx-auto lg:mx-0">
              <div className="absolute inset-0 bg-gradient-primary rounded-full blur-xl opacity-30 animate-pulse" />

              <div className="relative w-full h-full glass rounded-full p-2 hover:shadow-glow-primary transition-all duration-500 group">
                <div className="w-full h-full cursor-pointer rounded-full overflow-hidden bg-gradient-secondary">
                  <img src="/Images/profileLogo.jpg" alt="Divyansh Tailor - Software Developer" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
              </div>

              <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary/30 rounded-full animate-float" />
              <div className="absolute -bottom-6 -left-6 w-12 h-12 bg-accent/20 rounded-full animate-float" style={{ animationDelay: '1s' }} />
            </div>
          </div>

          <div ref={contentRef} className="space-y-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-light text-foreground mb-4">
                About <span className="text-primary-glow">Me</span>
              </h2>
              <div className="w-20 h-1 bg-gradient-primary rounded-full mb-6" />
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              I am a Software Developer with experience building scalable full-stack web applications using React.js, Next.js, Node.js, TypeScript, GraphQL, TypeORM, and PostgreSQL.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              My work spans ERP development, REST APIs, GraphQL APIs, HRM and CRM modules, and enterprise software, with a strong focus on clean architecture, performance, and maintainable code.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <div className="glass px-4 py-2 rounded-lg">
                <span className="text-primary-glow font-medium">2+</span>
                <span className="text-muted-foreground ml-1">Years Experience</span>
              </div>
              <div className="glass px-4 py-2 rounded-lg">
                <span className="text-secondary-glow font-medium">2</span>
                <span className="text-muted-foreground ml-1">Projects Completed</span>
              </div>
              <div className="glass px-4 py-2 rounded-lg">
                <span className="text-accent-glow font-medium">MCA</span>
                <span className="text-muted-foreground ml-1">Postgraduate</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 grid lg:grid-cols-2 gap-8">
          <div>
            <h3 className="text-3xl font-light text-foreground mb-8">
              Technical <span className="text-primary-glow">Experience</span>
            </h3>
            <div className="space-y-6">
              {experiences.map((experience) => (
                <article key={experience.company} className="glass p-6 rounded-xl">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                    <div>
                      <h4 className="text-xl font-semibold text-foreground">{experience.role}</h4>
                      <p className="text-primary-glow">{experience.company}</p>
                    </div>
                    <div className="text-sm text-muted-foreground sm:text-right">
                      <p>{experience.period}</p>
                      <p>{experience.location}</p>
                    </div>
                  </div>
                  <ul className="space-y-2 text-muted-foreground">
                    {experience.points.map((point) => (
                      <li key={point} className="leading-relaxed">• {point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-3xl font-light text-foreground mb-8">
              My <span className="text-primary-glow">Education</span>
            </h3>
            <div className="space-y-6">
              {education.map((item) => (
                <article key={item.degree} className="glass p-6 rounded-xl">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center shrink-0">
                      <GraduationCap size={24} className="text-primary-foreground" />
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-foreground">{item.degree}</h4>
                      <p className="text-muted-foreground mt-2">{item.school}</p>
                      <p className="text-primary-glow mt-3">{item.period}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-20">
          <h3 className="text-3xl font-light text-center text-foreground mb-12">
            My <span className="text-primary-glow">Skills</span>
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <div key={skill.name} className="glass p-6 cursor-pointer rounded-xl hover:shadow-glow-primary transition-all duration-300 hover:scale-105 group">
                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center group-hover:animate-bounce">
                    <skill.icon size={24} className="text-primary-foreground" />
                  </div>

                  <h4 className="text-lg font-medium text-foreground">{skill.name}</h4>

                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-gradient-primary h-2 rounded-full transition-all duration-1000" style={{ width: `${skill.level}%` }} />
                  </div>

                  <span className="text-primary-glow font-medium">{skill.level}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
    </section>
  );
};

export default About;
