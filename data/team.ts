export type TeamMember = {
    id: string;
    name: string;
    image?: string;
    roleKey: string;
    bioKey: string;
    skills: string[];
};

export const team: TeamMember[] = [
    {
        id: "julia",
        name: "Julia Leocadio",
        image: "/images/julia.png",
        roleKey: "julia.role",
        bioKey: "julia.bio",
        skills: ["Cybersecurity", "Next.js", "Python", "OWASP"]
    },
    {
        id: "paula",
        name: "Paula Juvenal",
        image: "/images/Paula.png",
        roleKey: "paula.role",
        bioKey: "paula.bio",
        skills: ["Legal Expertise", "Operations", "Coordination", "Leadership"]
    },
    {
        id: "melvin",
        name: "Melvin",
        image: "/images/melvin.png",
        roleKey: "melvin.role",
        bioKey: "melvin.bio",
        skills: ["Client Relationship", "Sales Operation", "Lead Generation", "Outreach"]
    },
    {
        id: "juan",
        name: "Juan Pires Da Silva",
        image: "/images/juan.png",
        roleKey: "juan.role",
        bioKey: "juan.bio",
        skills: ["Python", "SQL", "React", "Cybersecurity"]
    },
    {
        id: "ismael",
        name: "Ismael Hinojosa",
        image: "/images/ismael.png",
        roleKey: "ismael.role",
        bioKey: "ismael.bio",
        skills: ["Cybersecurity", "OWASP", "Web application security", "Python"]
    }
]