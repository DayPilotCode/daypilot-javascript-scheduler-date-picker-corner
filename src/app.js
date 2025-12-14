import {DayPilot} from "@daypilot/daypilot-lite-javascript";

const scheduler = new DayPilot.Scheduler("dp", {
  timeHeaders: [
    {groupBy: "Day", format:"MMMM d, yyyy"},
    {groupBy: "Hour", format: "h tt"}
  ],
  scale: "Hour",
  days: 7,
  startDate: DayPilot.Date.today(),
  cellWidth: 60,
  onTimeRangeSelected: async (args) => {
    const scheduler = args.control;
    const modal = await DayPilot.Modal.prompt("Create a new event:", "Event 1");
    scheduler.clearSelection();
    if (modal.canceled) { return; }
    scheduler.events.add({
      start: args.start,
      end: args.end,
      id: DayPilot.guid(),
      resource: args.resource,
      text: modal.result
    });
  },
  treeEnabled: true,
  onBeforeCornerRender: args => {
    args.areas = [
      {
        top: "calc(50% - 10px)",
        left: "calc(50% - 10px)",
        width: 20,
        height: 20,
        style: "cursor: pointer",
        symbol: "icons/daypilot.svg#calendar",
        onClick: args => {
          const picker = new DayPilot.DatePicker({
            target: args.originalEvent.currentTarget,
            resetTarget: false,
            date: scheduler.getViewport().start,
            onTimeRangeSelect: args => {
              // don't write the value to the `target` element
              args.preventDefault();
              picker.close();

              scheduler.update({startDate: args.start});
            }
          });
          picker.show();
        }
      }
    ]
  }
});
scheduler.init();

const app = {
  init() {
    const resources = [
      {name: "Resource 1", id: "R1"},
      {name: "Resource 2", id: "R2"},
      {name: "Resource 3", id: "R3"},
      {name: "Resource 4", id: "R4"},
      {name: "Resource 5", id: "R5"},
      {name: "Resource 6", id: "R6"},
      {name: "Resource 7", id: "R7"},
      {name: "Resource 8", id: "R8"},
      {name: "Resource 9", id: "R9"},
    ];
    const events = [];
    scheduler.update({resources, events});
  }
};
app.init();
