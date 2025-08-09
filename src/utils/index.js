// export const getDateDifferenceFromNow = (fromDate) => {
//   let difference = new Date().getTime() - new Date(fromDate).getTime();

//   difference = difference / 1000;
//   let yearDifference = Math.floor(difference / 31536000);
//   difference -= yearDifference * 31536000;
//   let monthDifference = Math.floor(difference / 2592000);
//   difference -= monthDifference * 2592000;
//   let weekDifference = Math.floor(difference / 604800);
//   difference -= weekDifference * 604800;
//   let dayDifference = Math.floor(difference / 86400);
//   difference -= dayDifference * 86400;
//   let hourDifference = Math.floor(difference / 3600);
//   difference -= hourDifference * 3600;
//   let minuteDifference = Math.floor(difference / 60);
//   difference -= minuteDifference * 60;

//   let message;

//   if (yearDifference > 0 && yearDifference <= 1) {
//     message = `${yearDifference} year`;
//   } else if (weekDifference > 1) {
//     message = `${yearDifference} years`;
//   }

//   if (monthDifference > 0 && monthDifference <= 1) {
//     message = message
//       ? `${message} ${monthDifference} month`
//       : `${monthDifference} month`;
//   } else if (monthDifference > 1) {
//     message = message
//       ? `${message} ${monthDifference} months`
//       : `${monthDifference} months`;
//   }

//   if (weekDifference > 0 && weekDifference <= 1) {
//     message = message
//       ? `${message} ${weekDifference} week`
//       : `${weekDifference} week`;
//   } else if (weekDifference > 1) {
//     message = message
//       ? `${message} ${weekDifference} weeks`
//       : `${weekDifference} weeks`;
//   }

//   if (dayDifference > 0 && dayDifference <= 1) {
//     message = message
//       ? `${message} ${dayDifference} day`
//       : `${dayDifference} day`;
//   } else if (dayDifference > 1) {
//     message = message
//       ? `${message} ${dayDifference} days`
//       : `${dayDifference} days`;
//   }

//   if (hourDifference > 0) {
//     message = message
//       ? `${message} ${hourDifference} hour`
//       : `${hourDifference} hour`;
//   }

//   if (minuteDifference > 0) {
//     message = message
//       ? `${message} ${minuteDifference} minutes`
//       : `${minuteDifference} minutes`;
//   }

//   if (difference) {
//     message = message
//       ? `${message} ${Math.round(difference)} seconds`
//       : `${Math.round(difference)} seconds`;
//   }

//   return message;
// };

export const getDateDifferenceFromNow = (fromDate) => {
  let difference = Math.floor(
    (new Date().getTime() - new Date(fromDate).getTime()) / 1000
  );

  const units = [
    { label: "year", seconds: 31536000 },
    { label: "month", seconds: 2592000 },
    { label: "week", seconds: 604800 },
    { label: "day", seconds: 86400 },
    { label: "hour", seconds: 3600 },
    { label: "minute", seconds: 60 },
    { label: "second", seconds: 1 },
  ];

  let result = [];

  for (let unit of units) {
    const amount = Math.floor(difference / unit.seconds);
    if (amount > 0) {
      result.push(`${amount} ${unit.label}${amount > 1 ? "s" : ""}`);
      difference -= amount * unit.seconds;
    }

    if (result.length === 2) break; // only keep max 2 units
  }

  return result.length > 0 ? result.join(" ") + " ago" : "just now";
};
