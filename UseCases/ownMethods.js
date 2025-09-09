export function PrintExtremeValues(extremeValues)
{
	console.log(`\tEvent with minimum attendees: "${extremeValues.min.name}" with ${extremeValues.min.attendees} attendees`);
	console.log(`\tEvent with maximum attendees: "${extremeValues.max.name}" with ${extremeValues.max.attendees} attendees`);
}