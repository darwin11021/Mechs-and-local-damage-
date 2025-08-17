Hooks.once("init", () => {
  console.log("Abyss Mech | Initializing");

  class MechSheet extends ActorSheet {
    static get defaultOptions() {
      return mergeObject(super.defaultOptions, {
        classes: ["dnd5e", "sheet", "actor", "mech"],
        template: "modules/abyss-mech/templates/mech-sheet.hbs",
        width: 700,
        height: 600
      });
    }

    getData() {
      const data = super.getData();
      
      // Ensure system defaults exist
      data.system = data.system || {};
      data.system.calibration = data.system.calibration || { state: "Not Calibrated" };
      data.system.hp = data.system.hp || {
        total: 100,
        localized: {
          head: 10, frontTorso: 20, backTorso: 20,
          leftArm: 10, rightArm: 10,
          leftLeg: 15, rightLeg: 15,
          frontLeftShoulder: 5, frontRightShoulder: 5,
          backLeftShoulder: 5, backRightShoulder: 5
        }
      };
      data.system.armor = data.system.armor || { total: 100, localized: {...data.system.hp.localized} };

      return data;
    }
  }

  Actors.registerSheet("abyss-mech", MechSheet, {
    types: ["vehicle"],
    makeDefault: true,
    label: "Mech Sheet"
  });
});
