import { events } from './Entities/events.js';
import { SortByLetterAoE, SortByDate, SortByAttendees, FindExtremeValue, PrintEvents } from './UseCases/mainMethods.js';
import { CountFutureAttendees } from './UseCases/additionalMethods.js';
import { PrintExtremeValues } from './UseCases/ownMethods.js';

console.log("System of planning events:");

console.log("Initial data:"); PrintEvents(events); console.log();

console.log(`Task 1:`); PrintEvents(SortByLetterAoE(events)); console.log();
console.log(`Task 2:`); PrintEvents(SortByDate(events)); console.log();
console.log(`Task 3:`); PrintEvents(SortByAttendees(events)); console.log();
console.log(`Task 4:`); PrintExtremeValues(FindExtremeValue(events)); console.log();
console.log(`Task 5:`); PrintEvents(events); console.log();
console.log(`Task 6 (additional):\n\tTotal number of attendees in future events: ${CountFutureAttendees(events)}`);