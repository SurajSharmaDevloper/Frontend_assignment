# All Work screen design note

## Three questions for the 10am check-in

1. **What work is due or overdue this week?** The deadline summary shows the total and separates overdue, due today, and upcoming work.
2. **What should get focus first?** The priority summary shows urgent and high-priority open items separately.
3. **What is blocked, and who is waiting?** The blocked summary shows the count and two soonest-due examples with client and owner details. Selecting it filters the full table to all blocked work.

The existing page heading, filter section, table layout, and type styles are retained. Three summary cards use the same card treatment as the previous screen and make the assignment questions answerable without scanning the table. Selecting a summary applies its matching filter; all existing search and filter controls remain visible and available.

The table keeps every work record and all assignment fields: ID, title, client, brand, type, status, priority, owners, and due date. The original grouping and table styling are retained. Narrow screens retain access to every column through horizontal table scrolling.

The zero-record case is handled with zero-valued summaries and an empty-table message. Counts and rows are derived from the JSON dataset, so a larger dataset such as five times the baseline updates the summaries and table without a separate mockup.

## AI usage

I used OpenAI Codex to summarize the assignment brief, review the project and its data, and help me work faster while implementing the summaries and filters. It also helped review the code and spot potential errors. I reviewed the final changes and ran `npm run build` and `npm run lint` to check them.
