// export const matchJobDescription = (
//     resumeSkills,
//     jdText
// ) => {

//     const matchedSkills = [];

//     const missingSkills = [];

//     const jdLower =
//         jdText.toLowerCase();

//     resumeSkills.forEach((skill) => {

//         if (
//             jdLower.includes(
//                 skill.toLowerCase()
//             )
//         ) {

//             matchedSkills.push(skill);

//         }

//         else {

//             missingSkills.push(skill);

//         }

//     });

//     const matchPercentage =
//         resumeSkills.length === 0
//             ? 0
//             : Math.round(
//                 (
//                     matchedSkills.length /
//                     resumeSkills.length
//                 ) * 100
//             );

//     return {

//         matchPercentage,

//         matchedSkills,

//         missingSkills

//     };

// };


import fs from "fs";

const skillsDatabase = JSON.parse(
    fs.readFileSync(
        "./data/skills.json",
        "utf8"
    )
);

export const matchJobDescription = (
    resumeSkills,
    jdText
) => {

    const jdSkills = [];

    const jdLower =
        jdText.toLowerCase();

    skillsDatabase.forEach((skill) => {

        if (
            jdLower.includes(
                skill.toLowerCase()
            )
        ) {

            jdSkills.push(skill);

        }

    });

    const matchedSkills =
        resumeSkills.filter(
            skill =>
                jdSkills.includes(skill)
        );

    const missingSkills =
        jdSkills.filter(
            skill =>
                !resumeSkills.includes(skill)
        );

    const matchPercentage =
        jdSkills.length === 0
            ? 0
            : Math.round(
                (
                    matchedSkills.length /
                    jdSkills.length
                ) * 100
            );

    return {

        matchPercentage,

        matchedSkills,

        missingSkills,

        jdSkills

    };

};