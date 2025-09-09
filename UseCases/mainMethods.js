export function SortByLetterAoE(array)
{
	let newArray = [];

	array.forEach
	(
		event =>
		{
			let name = event.name.toLowerCase();
			if (name.includes('a') || name.includes('e')) { newArray.push(event); }
		}
	);

	return newArray;
}

export function SortByDate(array)
{
	array.sort((item1, item2) => new Date(item1.date) - new Date(item2.date));
	return array;
}

export function SortByAttendees(array)
{
	let amount = 0;
	array.forEach(item => amount += item.attendees);
	let average = Math.round(amount / array.length);
	
	let newArray = array.filter(item => item.attendees > average);
	return newArray;
}

export function FindExtremeValue(array) 
{
	let min = array[0];
	let max = array[0];
	
	array.forEach
	(
		item =>
		{
			if (item.attendees < min.attendees) { min = item; }
			if (item.attendees > max.attendees) { max = item; }
		}
	);
	
	return { min, max };
}

export function PrintEvents(events)
{
    events.forEach
	(
        item => console.log(`\tConference "${item.name}" will take place on ${item.date.split('-').reverse().join('.')}, number of attendees: ${item.attendees}`)
    );
}