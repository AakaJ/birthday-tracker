import nodemailer from "nodemailer";
import cron from "node-cron";
import Family from "../schemas/family.schema.js";
import dotenv from "dotenv";
dotenv.config({
  quiet: true,
});

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

const isBirthdayOnDate = (birthday, targetDate) => {
  return (
    birthday.getMonth() === targetDate.getMonth() &&
    birthday.getDate() === targetDate.getDate()
  );
};

// FIXED: Check if birthday falls within a date range with proper date normalization
const isBirthdayInRange = (birthday, startDate, endDate) => {
  // Normalize start and end dates to midnight
  const normalizedStart = new Date(startDate);
  normalizedStart.setHours(0, 0, 0, 0);
  
  const normalizedEnd = new Date(endDate);
  normalizedEnd.setHours(0, 0, 0, 0);
  
  const startYear = normalizedStart.getFullYear();

  // Create birthday in the start year at midnight
  let birthdayThisYear = new Date(
    startYear,
    birthday.getMonth(),
    birthday.getDate(),
    0, 0, 0, 0  // Set to midnight
  );

  // If the birthday already passed this year, check next year
  if (birthdayThisYear < normalizedStart) {
    birthdayThisYear = new Date(
      startYear + 1,
      birthday.getMonth(),
      birthday.getDate(),
      0, 0, 0, 0  // Set to midnight
    );
  }

  return birthdayThisYear >= normalizedStart && birthdayThisYear <= normalizedEnd;
};

// FIXED: Set to midnight to avoid time comparison issues
const getDaysFromNow = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  date.setHours(0, 0, 0, 0);  // Normalize to midnight
  return date;
};

// Get a date range
const getDateRange = (startDays, endDays) => {
  return {
    start: getDaysFromNow(startDays),
    end: getDaysFromNow(endDays),
  };
};

const checkBirthdays = async () => {
  try {
    const today = getDaysFromNow(0);
    const nextWeekRange = getDateRange(1, 7);

    const families = await Family.find({});

    const allBirthdaysToday = [];
    const allBirthdaysNextWeek = [];
    let totalEmailsSent = 0;

    for (const family of families) {
      if (!family.members || family.members.length === 0) continue;

      const familyBirthdaysToday = [];
      const familyBirthdaysNextWeek = [];

      for (const member of family.members) {
        if (!member.birthday) continue;

        if (isBirthdayOnDate(member.birthday, today)) {
          const birthdayPerson = {
            name: member.name,
            email: member.email,
            birthday: member.birthday,
            familyName: family.family_name,
          };

          familyBirthdaysToday.push(birthdayPerson);
          allBirthdaysToday.push(birthdayPerson);
        }

        if (
          isBirthdayInRange(
            member.birthday,
            nextWeekRange.start,
            nextWeekRange.end
          )
        ) {
          const birthdayPerson = {
            name: member.name,
            email: member.email,
            birthday: member.birthday,
            familyName: family.family_name,
          };
          familyBirthdaysNextWeek.push(birthdayPerson);
          allBirthdaysNextWeek.push(birthdayPerson);
        }
      }

      // Send emails if there are birthdays today OR upcoming
      if (
        familyBirthdaysToday.length > 0 ||
        familyBirthdaysNextWeek.length > 0
      ) {
        const emailsSent = await notifyFamilyMembers(
          family.members,
          familyBirthdaysToday,
          familyBirthdaysNextWeek,
          family.family_name
        );
        totalEmailsSent += emailsSent;
      }
    }

    console.log(`Found ${allBirthdaysToday.length} birthdays today`);
    console.log(
      `Found ${allBirthdaysNextWeek.length} birthdays in the next week`
    );
    console.log(`Sent ${totalEmailsSent} emails`);

    return {
      birthdaysToday: allBirthdaysToday,
      birthdaysNextWeek: allBirthdaysNextWeek,
    };
  } catch (err) {
    console.error(`Error checking birthdays: ${err}`);
    throw err;
  }
};

const notifyFamilyMembers = async (
  familyMembers,
  birthdaysToday,
  birthdaysNextWeek,
  familyName
) => {
  let emailCount = 0;

  for (const member of familyMembers) {
    if (!member.email) continue;

    let htmlContent = `<div style="font-family: Arial, sans-serif;">`;
    htmlContent += `<h1>🏠 ${familyName} Birthday Reminders</h1>`;

    if (birthdaysToday.length > 0) {
      htmlContent += `<h2 style="color: #FF6B6B;">🎉 Birthday${
        birthdaysToday.length > 1 ? "s" : ""
      } Today!</h2><ul>`;
      birthdaysToday.forEach((person) => {
        const birthDate = new Date(person.birthday);
        const formattedDate = birthDate.toLocaleString("en-UK", {
          month: "long",
          day: "numeric",
        });
        htmlContent += `<li style="font-size: 18px; margin: 8px 0; font-weight: bold;">${person.name} - ${formattedDate} 🎂</li>`;
      });
      htmlContent += "</ul>";
    }

    if (birthdaysNextWeek.length > 0) {
      htmlContent += `<h2 style="color: #2196F3;">📅 Upcoming Birthdays (Next 7 Days):</h2><ul>`;
      birthdaysNextWeek.forEach((person) => {
        const birthDate = new Date(person.birthday);
        const formattedDate = birthDate.toLocaleString("en-UK", {
          month: "long",
          day: "numeric",
        });
        htmlContent += `<li style="font-size: 16px; margin: 8px 0;">${person.name} - ${formattedDate}</li>`;
      });
      htmlContent += `</ul>`;
    }

    htmlContent += "</div>";

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: member.email,
      subject: `🎂 ${familyName} - Birthday Reminders`,
      html: htmlContent,
    };

    try {
      await transporter.sendMail(mailOptions);
      emailCount++;
    } catch (err) {
      console.error(`Failed to send email to ${member.email}: ${err}`);
    }
  }

  console.log(`Sent ${emailCount} emails to ${familyName}`);
  return emailCount;
};

let cachedBirthdayData = {
  birthdaysToday: [],
  birthdaysNextWeek: [],
  lastChecked: null,
};

// DAILY CHECK: Runs every day at midnight - sends emails for TODAY's birthdays
cron.schedule("0 0 * * *", async () => {
  console.log("Running daily birthday check for today's birthdays...");
  
  try {
    const today = getDaysFromNow(0);
    const families = await Family.find({});
    
    for (const family of families) {
      if(!family.members || family.members.length === 0) continue;
      
      const birthdaysToday = [];
      
      for (const member of family.members) {
        if(!member.birthday) continue;
        
        if (isBirthdayOnDate(member.birthday, today)) {
          birthdaysToday.push({
            name: member.name,
            email: member.email,
            birthday: member.birthday,
            familyName: family.family_name
          });
        }
      }
      
      // Only send if there's a birthday TODAY
      if (birthdaysToday.length > 0) {
        await notifyFamilyMembers(
          family.members,
          birthdaysToday,
          [], // No upcoming birthdays in daily check
          family.family_name
        );
      }
    }
  } catch (err) {
    console.error(`Daily birthday check error: ${err}`);
  }
});

// WEEKLY CHECK: Runs every Monday at midnight - sends reminder for upcoming birthdays
cron.schedule("0 0 * * 1", async () => {
  console.log("Running weekly birthday reminder check...");
  
  try {
    const data = await checkBirthdays();
    cachedBirthdayData = {
      ...data,
      lastChecked: new Date(),
    };
  } catch (err) {
    console.error(`Weekly birthday check error: ${err}`);
  }
});

export const upcomingBirthdays = async (req, res) => {
  try {
    // Check once per week instead of daily
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

    if (
      !cachedBirthdayData.lastChecked ||
      cachedBirthdayData.lastChecked < oneWeekAgo
    ) {
      const data = await checkBirthdays();
      cachedBirthdayData = {
        ...data,
        lastChecked: new Date(),
      };
    }

    res.json({
      success: true,
      data: cachedBirthdayData,
      lastChecked: cachedBirthdayData.lastChecked,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

export const manualCheckBirthdays = async (req, res) => {
  try {
    const data = await checkBirthdays();
    cachedBirthdayData = {
      ...data,
      lastChecked: new Date(),
    };

    res.json({
      success: true,
      data: cachedBirthdayData,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

export const birthdayRange = async (req, res) => {
  try {
    const { days } = req.query;
    const daysAhead = parseInt(days) || 7;

    const family = await Family.findById(req.user.family_id);

    if (!family) {
      return res.status(404).json({
        success: false,
        error: "Family not found",
      });
    }

    const targetDate = getDaysFromNow(daysAhead);
    const birthdays = [];

    if (family.members && family.members.length > 0) {
      for (const member of family.members) {
        if (member.birthday && isBirthdayOnDate(member.birthday, targetDate)) {
          birthdays.push({
            name: member.name,
            email: member.email,
            birthday: member.birthday,
            familyName: family.family_name,
          });
        }
      }
    }

    res.json({
      success: true,
      date: targetDate,
      birthdays,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

export const specificFamilyBirthdays = async (req, res) => {
  try {
    if (req.isAuthenticated()) {
        const family = await Family.findById(req.user.family_id).populate("members", "name birthday");

        if (!family) {
        return res.status(404).json({
            success: false,
            error: "Family not found",
        });
        }

        const today = getDaysFromNow(0);
        const nextWeekRange = getDateRange(1, 7);

        const birthdaysToday = [];
        const birthdaysNextWeek = [];

        for (const member of family.members || []) {
        if (!member.birthday) continue;

        if (isBirthdayOnDate(member.birthday, today)) {
            birthdaysToday.push({
            name: member.name,
            email: member.email,
            birthday: member.birthday,
            });
        }

        if (
            isBirthdayInRange(
            member.birthday,
            nextWeekRange.start,
            nextWeekRange.end
            )
        ) {
            birthdaysNextWeek.push({
            name: member.name,
            email: member.email,
            birthday: member.birthday,
            });
        }
        }

        res.json({
        success: true,
        familyName: family.family_name,
        today: birthdaysToday,
        nextWeek: birthdaysNextWeek,
        });
    } else {
        res.status(401).json({
            message: "Unauthorized",
        })
    }
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
    console.log(err.message);
  }
};