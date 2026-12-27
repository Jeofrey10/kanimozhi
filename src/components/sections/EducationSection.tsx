import { EDUCATION } from '../../data/portfolio';

export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="section"
    >
      <div className="wrap grid gap-x-8 gap-y-10 md:grid-cols-12">
        <h2
          id="education-heading"
          className="text-[clamp(2rem,3.4vw,3rem)] md:col-span-3"
        >
          Education
        </h2>
        <ul className="grid gap-x-8 gap-y-10 md:col-span-9 md:grid-cols-2">
          {EDUCATION.map((item) => (
            <li key={item.id} className="border-t border-aubergine/30 pt-5">
              <h3 className="text-[1.625rem] font-normal leading-tight">
                {item.degree}
              </h3>
              <p className="mt-3">{item.institution}</p>
              <p className="text-violet">{item.status}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
