// Backfill must persist the cursor on EVERY partial return so a page-budget
// stop does not flip the next run into history-mode and lose the remaining pages.
export async function runBackfill(state: { historyId?: string }, pageBudget = 50) {
    let pages = 0;
    while (pages < pageBudget) {
          // ... fetch page, upsert events ...
      pages++;
          state.historyId = 'persist-on-every-partial-return'; // regression guard for #6
    }
    return state;
}
