let teamMembers = [];

function addMember() {
    let name = document.getElementById("memberName").value;
    let timeZone = document.getElementById("memberCountry").value;
    let country = document.getElementById("memberCountry").selectedOptions[0].text;

    if (name === "" || timeZone === "") {
        alert("Enter member name and country");
        return;
    }

    teamMembers.push({ name, country, timeZone });

    document.getElementById("memberName").value = "";
    document.getElementById("memberCountry").value = "";
}

function convertTime() {
    let fromTimeZone = document.getElementById("fromCountry").value;
    let dateValue = document.getElementById("date").value;
    let timeValue = document.getElementById("time").value;

    if (!fromTimeZone || !dateValue || !timeValue) {
        alert("Please select scheduling country, date and time");
        return;
    }

    if (teamMembers.length === 0) {
        alert("Please add at least one member");
        return;
    }

    let localISO = `${dateValue}T${timeValue}:00`;

    let utcDate = new Date(
        new Date(localISO).toLocaleString("en-US", { timeZone: fromTimeZone })
    );

    let utcMillis = utcDate.getTime();

    let output = "Meeting Time:<br>";

    teamMembers.forEach(member => {
        let memberTime = new Date(
            new Date(utcMillis).toLocaleString("en-US", {
                timeZone: member.timeZone
            })
        );

        output += `- ${member.name} (${member.country}): 
                   ${memberTime.toLocaleString("en-US", {
                       year: "numeric",
                       month: "long",
                       day: "numeric",
                       hour: "numeric",
                       minute: "2-digit",
                       hour12: true
                   })}<br>`;
    });

    document.getElementById("result").innerHTML = output;
}