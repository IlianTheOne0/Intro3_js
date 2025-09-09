export function CountFutureAttendees(array, today = new Date())
{
	let result = 0;
	
	array.forEach
	(
		item =>
		{
			let date = new Date(item.date);
			if (date > today) { result += item.attendees; }
		}
	);

	return result;
}