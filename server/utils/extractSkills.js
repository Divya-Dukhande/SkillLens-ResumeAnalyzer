import fs from "fs";

const skillsDatabase = JSON.parse(
    fs.readFileSync(
        "./data/skills.json",
        "utf8"
    )
);

export const extractSkills = (resumeText) => {

    const text =
        resumeText.toLowerCase();

    const foundSkills = [];

    skillsDatabase.forEach((skill) => {

        if (
            text.includes(
                skill.toLowerCase()
            )
        ) {

            foundSkills.push(skill);

        }

    });

    return [
        ...new Set(foundSkills)
    ];

};