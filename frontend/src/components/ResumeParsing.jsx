import React from "react";
import { User, Mail, Phone, MapPin, Award, Briefcase, BookOpen } from "lucide-react";
import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 }
  }
};

const item = {
  hidden: { opacity: 0, x: -10 },
  show: { opacity: 1, x: 0 }
};

function ResumeSection({ icon: Icon, title, children, isEmpty }) {
  if (isEmpty) return null;

  return (
    <motion.div variants={item} className="border-b border-border py-4 last:border-0">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
          <Icon className="w-4 h-4" />
        </div>
        <h3 className="font-semibold text-foreground text-sm">{title}</h3>
      </div>
      {children}
    </motion.div>
  );
}

export default function ResumeParsing({ data }) {
  if (!data) return null;

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="bg-card border border-border rounded-xl p-6"
    >
      <h2 className="text-xl font-bold text-foreground mb-6">Parsed Resume Data</h2>

      {/* Personal Info */}
      <ResumeSection
        icon={User}
        title="Personal Information"
        isEmpty={!data.name && !data.email && !data.phone && !data.location}
      >
        {data.name && <p className="text-sm text-foreground font-semibold mb-2">{data.name}</p>}
        {data.email && (
          <p className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
            <Mail className="w-4 h-4" /> {data.email}
          </p>
        )}
        {data.phone && (
          <p className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
            <Phone className="w-4 h-4" /> {data.phone}
          </p>
        )}
        {data.location && (
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4" /> {data.location}
          </p>
        )}
      </ResumeSection>

      {/* Summary */}
      {data.summary && (
        <ResumeSection icon={BookOpen} title="Professional Summary">
          <p className="text-sm text-muted-foreground line-clamp-3">{data.summary}</p>
        </ResumeSection>
      )}

      {/* Experience */}
      <ResumeSection
        icon={Briefcase}
        title={`Experience (${data.experience?.length || 0})`}
        isEmpty={!data.experience || data.experience.length === 0}
      >
        <div className="space-y-3">
          {data.experience?.map((exp, idx) => (
            <div key={idx} className="text-sm">
              <p className="font-semibold text-foreground">{exp.title || "Position"}</p>
              {exp.company && (
                <p className="text-xs text-muted-foreground">{exp.company}</p>
              )}
              {exp.duration && (
                <p className="text-xs text-muted-foreground mt-1">{exp.duration}</p>
              )}
            </div>
          ))}
        </div>
      </ResumeSection>

      {/* Education */}
      <ResumeSection
        icon={Award}
        title={`Education (${data.education?.length || 0})`}
        isEmpty={!data.education || data.education.length === 0}
      >
        <div className="space-y-3">
          {data.education?.map((edu, idx) => (
            <div key={idx} className="text-sm">
              <p className="font-semibold text-foreground">{edu.degree || "Education"}</p>
              {edu.institution && (
                <p className="text-xs text-muted-foreground">{edu.institution}</p>
              )}
              {edu.year && (
                <p className="text-xs text-muted-foreground mt-1">{edu.year}</p>
              )}
            </div>
          ))}
        </div>
      </ResumeSection>

      {/* Skills */}
      {data.skills && data.skills.length > 0 && (
        <ResumeSection icon={Award} title={`Skills (${data.skills.length})`}>
          <div className="flex flex-wrap gap-2">
            {data.skills.map((skill, idx) => (
              <span
                key={idx}
                className="px-2 py-1 bg-secondary text-foreground text-xs rounded-md"
              >
                {skill}
              </span>
            ))}
          </div>
        </ResumeSection>
      )}
    </motion.div>
  );
}
