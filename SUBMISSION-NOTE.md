# All Work screen design note

## Three questions for the 10am check-in

1. **What work is due or overdue this week?** The deadline summary shows the total and separates overdue, due today, and upcoming work.
2. **What should get focus first?** The priority summary shows urgent and high-priority open items separately.
3. **What is blocked, and who is waiting?** The blocked summary shows the count and two soonest-due examples with client and owner details. Selecting it filters the full table to all blocked work.

The summaries appear before search, filters, and the work table so the key counts are visible without scanning rows. Selecting a summary applies its matching filter. The collapsed search and filter disclosure keeps the first view focused while retaining all filter controls and exposing the active-filter count.

The table keeps every work record and all assignment fields: ID, title, client, brand, type, status, priority, owners, and due date. Due dates, status, and priority use restrained emphasis so late and urgent work is easier to spot. Narrow screens retain access to every column through horizontal table scrolling.

The zero-record case is handled with zero-valued summaries and an empty-table message. Counts and rows are derived from the JSON dataset, so a larger dataset such as five times the baseline updates the summaries and table without a separate mockup.

## AI usage

AI assisted with interpreting the assignment, comparing the screen to its design reference, and implementing and reviewing the React and CSS changes. The resulting changes were reviewed in the project and checked with the production build and ESLint.
