// ---------------------------------------------------------------------------------------
// CONSTANTS
// ---------------------------------------------------------------------------------------

const CHARACTER_CODE_0 = 0x30;
const CHARACTER_CODE_9 = 0x39;

// ---------------------------------------------------------------------------------------
// METHODS
// ---------------------------------------------------------------------------------------

/**
 * Extracts the number from the given string
 * @param {String} durationString Duration string in minutes 
 * @returns The given minutes as a number
 * @author Álvaro Fernández Barrero 
 */
function extractNumberFromDuration(durationString)
{
    let minutes = 0;

    for (let i = 0; i < durationString.length; i++)
    {
        const characterCode = durationString.charCodeAt(i);

        if (CHARACTER_CODE_0 > characterCode || CHARACTER_CODE_9 < characterCode)
            break;

        minutes *= 10;
        minutes += Number.parseInt(durationString[i]);
    }

    return minutes;
}

/**
 * Formats into H:MM the duration string given assuming the number to be minutes
 * @param {String} durationString Duration string in minutes 
 * @returns Duration in H:MM format
 * @author Álvaro Fernández Barrero 
 */
export function formatDurationString(durationString)
{
    const minutesAmount = extractNumberFromDuration(durationString);

    const minutes = minutesAmount % 60;
    const hours = Math.floor(minutesAmount / 60);

    return `${hours}:${minutes < 9 ? "0" : ""}${minutes}`;
}