# Phase 1 · Core planner (one person, local)

Gate: Maarten plans his own days with Kivumi on the web and on Android. Everything is stored on the device; sync arrives in Phase 2.

## Feature: Calendar views

Fields: Module calendar · Platform all · Phase 1 · Size L

### Story: Switch between day, week, month and agenda

Fields: Module calendar · Platform all · Phase 1 · Size M

As a planner user, I want one control to switch views, so I can zoom from today to the month without losing my place.

```gherkin
Scenario: Switch views with one control
  Given I am on the week view
  When I choose "Day"
  Then I see today's timeline with the current-time line

Scenario: The chosen view is remembered
  Given I chose the month view
  When I reload the app
  Then the month view is shown

Scenario: Move through dates
  Given I am on the day view for today
  When I choose "Next"
  Then the timeline shows tomorrow
  When I choose "Today"
  Then the timeline shows today again
```

### Story: Each view shows the right amount of a block

Fields: Module calendar · Platform all · Phase 1 · Size S

As a planner user, I want each view to show only what fits, so the month stays readable and the day view is useful.

```gherkin
Scenario Outline: Block content per view
  Given a block "Cooking" with 5 items of which 3 are done
  When I open the <view> view
  Then the block shows <shown>

  Examples:
    | view  | shown                                   |
    | month | its title and colour                    |
    | week  | its title and time                      |
    | day   | its title, time, "3/5" and first items  |
```

### Story: Open a block's detail panel from any view

Fields: Module calendar · Platform all · Phase 1 · Size M

```gherkin
Scenario: Open and close the detail panel
  Given a block "Study time" today
  When I select it in any view
  Then a detail panel shows its sections, items and notes
  When I close the panel
  Then I am back in the same view and date
```

## Feature: Blocks

Fields: Module calendar · Platform all · Phase 1 · Size L

### Story: Create a block on the timeline

Fields: Module calendar · Platform all · Phase 1 · Size M

```gherkin
Scenario: Create a block by dragging an empty slot
  Given the day view for today
  When I drag from 09:00 to 10:30 on the timeline
  And I name the block "Development time"
  Then a block "Development time" from 09:00 to 10:30 is shown
  And it is still there after I reload the app

Scenario: Create a block with the add button
  When I choose "Add block" and fill in a title, start and end
  Then the block appears at that time
```

### Story: Move, resize and delete a block

Fields: Module calendar · Platform all · Phase 1 · Size M

```gherkin
Scenario: Move a block
  Given a block from 09:00 to 10:00
  When I drag it to 14:00
  Then it runs from 14:00 to 15:00 after a reload

Scenario: Resize a block
  Given a block from 09:00 to 10:00
  When I drag its end to 11:00
  Then it runs from 09:00 to 11:00

Scenario: Delete a block
  Given a block "Laundry"
  When I delete it and confirm
  Then it is gone from every view
```

### Story: Add sections and items to a block

Fields: Module calendar · Platform all · Phase 1 · Size M

```gherkin
Scenario: Add a checklist and tick items
  Given a block "Mail and admin" with no sections
  When I add a checklist with "Inbox zero" and "Pay bills"
  And I tick "Pay bills"
  Then the block shows progress "1/2"

Scenario: Add a note section
  When I add a note "Ask Eri about Saturday"
  Then the note shows in the detail panel
```

## Feature: Inbox tasks

Fields: Module calendar · Platform all · Phase 1 · Size M

### Story: Keep tasks with a duration in an inbox and drag them onto the day

Fields: Module calendar · Platform all · Phase 1 · Size M

As a planner user, I want to collect tasks with an estimated duration first and plan them later, so I can fill gaps in my day.

```gherkin
Scenario: Add a task to the inbox
  When I add a task "Renew passport photos" of 30 minutes
  Then it is listed in the inbox without a time

Scenario: Plan an inbox task
  Given the inbox task "Renew passport photos" of 30 minutes
  When I drag it onto 16:00 in the day view
  Then a block from 16:00 to 16:30 is created
  And the task is no longer in the inbox
```

Notes: DayFlow's `kind: 'task'` and drag plugin may cover the drag; check the `dayflow-calendar` skill first.

## Feature: Routine templates

Fields: Module routines · Platform all · Phase 1 · Size L

### Story: Start with the default templates

Fields: Module routines · Platform all · Phase 1 · Size S

```gherkin
Scenario: Default templates exist on first start
  When I open the templates list for the first time
  Then I see Shower, Laundry, Cooking, Shopping, Mail and admin, Development time, Study time, Trip and Restaurant
  And each has a name, icon, colour, default duration and default sections
  And their names are shown in the app language
```

### Story: Create a block from a template and adjust its content

Fields: Module routines · Platform all · Phase 1 · Size M

```gherkin
Scenario: A block copies the template header
  Given the template "Cooking" with sections Menu, To buy and Notes
  When I add a "Cooking" block tonight at 18:30
  Then the block has the template's name, colour, duration and sections

Scenario: Changing a block leaves the template alone
  Given a "Cooking" block made from the template
  When I add "Curry" to its Menu
  Then the template "Cooking" still has an empty Menu

Scenario: Save a block as a template
  Given a block with my own sections
  When I choose "Save as template"
  Then a new template with those sections is listed
```

### Story: Create, edit and delete templates

Fields: Module routines · Platform all · Phase 1 · Size M

```gherkin
Scenario: Edit a template
  When I change the default duration of "Study time" to 90 minutes
  Then new "Study time" blocks are 90 minutes long
  And existing "Study time" blocks keep their length

Scenario: Delete a template
  When I delete the template "Shower"
  Then it is no longer listed
  And blocks made from it are kept
```

## Feature: Recurring blocks

Fields: Module routines · Platform all · Phase 1 · Size L

### Story: Repeat a block

Fields: Module routines · Platform all · Phase 1 · Size M

```gherkin
Scenario Outline: Repeat rules
  Given a block "Shower" today at 07:00
  When I set it to repeat <rule>
  Then it appears on <days>

  Examples:
    | rule                     | days                              |
    | daily                    | every day from today              |
    | on Monday and Thursday   | every Monday and Thursday         |
    | every 2 weeks            | today and every 14 days after     |
```

### Story: Edit one occurrence or all following ones

Fields: Module routines · Platform all · Phase 1 · Size M

```gherkin
Scenario: Change only this occurrence
  Given "Shower" repeats daily at 07:00
  When I move tomorrow's occurrence to 08:00 and choose "Only this one"
  Then tomorrow's is at 08:00 and the day after is at 07:00

Scenario: Change this and following occurrences
  When I move tomorrow's occurrence to 08:00 and choose "This and following"
  Then tomorrow's and every later one are at 08:00
  And today's stays at 07:00
```

Notes: store a repeat rule plus exceptions, not one row per occurrence. Write an ADR for the recurrence approach before coding.

## Feature: Clock and day dial

Fields: Module clock · Platform all · Phase 1 · Size L

### Story: Show a large clock with chosen time zones

Fields: Module clock · Platform all · Phase 1 · Size M

As Maarten, I want Belgian and Japanese time side by side, and any other zone when I need it.

```gherkin
Scenario: Default time zones
  When I open the clock for the first time
  Then it shows the time in Europe/Brussels and Asia/Tokyo

Scenario: Add any time zone
  When I add "America/New_York"
  Then its current time is shown with the others
  And my list of zones is kept after a reload

Scenario: Correct across daylight saving time
  Given the date is 30 March 2027 at 09:00 in Brussels
  Then the Tokyo clock shows 16:00
```

Notes: use the built-in `Intl.DateTimeFormat` with IANA zone names; no library needed. Test the offsets with fixed dates in Vitest.

### Story: Show the day's blocks on a 24-hour dial

Fields: Module clock · Platform all · Phase 1 · Size M

```gherkin
Scenario: Blocks appear as arcs on the dial
  Given blocks from 09:00 to 10:30 and from 13:00 to 14:00 today
  When I open the day dial
  Then I see two arcs in the blocks' colours at those times
  And a hand pointing at the current time

Scenario: Open a block from the dial
  When I select an arc
  Then its detail panel opens
```

## Feature: Focus timer

Fields: Module focus · Platform all · Phase 1 · Size M

### Story: Run a countdown for the current block

Fields: Module focus · Platform all · Phase 1 · Size M

```gherkin
Scenario: Start focus from the current block
  Given the block "Development time" runs now until 10:30
  When I choose "Focus"
  Then a countdown to 10:30 starts and the screen stays on

Scenario: Alert at the end while the app is open
  Given a focus countdown with 1 minute left
  When the minute passes
  Then the app plays a sound and shows "Focus time is over"

Scenario: Stop early
  When I stop the countdown
  Then the session is saved with its real end time
```

Notes: alerts with the app closed come in Phase 3 through the notifications adapter.
