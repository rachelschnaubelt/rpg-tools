import * as content from "./content";

describe("content", () => {
    it("exports expected room-related attribute lists", () => {
        expect(content.locationRoomTypes).toBeDefined();
        expect(content.locationLightingTypes).toBeDefined();
        expect(content.locationConditions).toBeDefined();
        expect(content.locationTemperature).toBeDefined();
        expect(content.locationSize).toBeDefined();
        expect(content.locationSounds).toBeDefined();
        expect(content.locationScent).toBeDefined();
        expect(content.locationAtmospheres).toBeDefined();
        expect(content.locationUniqueTraits).toBeDefined();
    });

    it("exports expected npc-related attribute lists", () => {
        expect(content.npcNames).toBeDefined();
        expect(content.npcClasses).toBeDefined();
        expect(content.npcRaces).toBeDefined();
    });

    it("exports expected creature-related attribute lists", () => {
        expect(content.creatureType).toBeDefined();
        expect(content.creatureSize).toBeDefined();
        expect(content.creatureCondition).toBeDefined();
        expect(content.creatureBehavior).toBeDefined();
    });

    it("exports expected item-related attribute lists", () => {
        expect(content.itemType).toBeDefined();
        expect(content.itemCondition).toBeDefined();
    });

    it("exports expected trap-related attribute lists", () => {
        expect(content.trapType).toBeDefined();
        expect(content.trapTrigger).toBeDefined();
        expect(content.trapEffect).toBeDefined();
        expect(content.trapDanger).toBeDefined();
    });

    it("exports expected exit-related attribute lists", () => {
        expect(content.exitSize).toBeDefined();
        expect(content.exitStyle).toBeDefined();
        expect(content.exitMaterial).toBeDefined();
        expect(content.exitCondition).toBeDefined();
    });

    it("has expected representative values", () => {
        expect(content.locationRoomTypes["Porch"]).toBe(0.5);
        expect(content.locationLightingTypes["Ambient"]).toBe(0.5);
        expect(content.npcNames["Cregdec"]).toBe(0.5);
        expect(content.creatureType["Dragon"]).toBe(0.5);
        expect(content.itemType["Weapon"]).toBe(0.5);
        expect(content.trapType["Mechanical"]).toBe(0.5);
        expect(content.exitCondition["Broken"]).toBe(0.5);
    });
});