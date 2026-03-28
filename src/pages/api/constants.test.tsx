import { ATTRIBUTE_LIST_ENDPOINTS, INVALID_ENDPOINT_MESSAGE, UNABLE_TO_SET_ATTRIBUTE_MESSAGE } from "./constants";
import * as content from "./content";

describe("constants", () => {
    it("exports the expected endpoint map entries", () => {
        expect(ATTRIBUTE_LIST_ENDPOINTS["creature-behavior"]).toBe(content.creatureBehavior);
        expect(ATTRIBUTE_LIST_ENDPOINTS["creature-condition"]).toBe(content.creatureCondition);
        expect(ATTRIBUTE_LIST_ENDPOINTS["creature-size"]).toBe(content.creatureSize);
        expect(ATTRIBUTE_LIST_ENDPOINTS["creature-type"]).toBe(content.creatureType);

        expect(ATTRIBUTE_LIST_ENDPOINTS["exit-condition"]).toBe(content.exitCondition);
        expect(ATTRIBUTE_LIST_ENDPOINTS["exit-material"]).toBe(content.exitMaterial);
        expect(ATTRIBUTE_LIST_ENDPOINTS["exit-size"]).toBe(content.exitSize);
        expect(ATTRIBUTE_LIST_ENDPOINTS["exit-style"]).toBe(content.exitStyle);

        expect(ATTRIBUTE_LIST_ENDPOINTS["item-condition"]).toBe(content.itemCondition);
        expect(ATTRIBUTE_LIST_ENDPOINTS["item-type"]).toBe(content.itemType);

        expect(ATTRIBUTE_LIST_ENDPOINTS["location-atmospheres"]).toBe(content.locationAtmospheres);
        expect(ATTRIBUTE_LIST_ENDPOINTS["location-conditions"]).toBe(content.locationConditions);
        expect(ATTRIBUTE_LIST_ENDPOINTS["location-lighting-types"]).toBe(content.locationLightingTypes);
        expect(ATTRIBUTE_LIST_ENDPOINTS["location-room-types"]).toBe(content.locationRoomTypes);
        expect(ATTRIBUTE_LIST_ENDPOINTS["location-scent"]).toBe(content.locationScent);
        expect(ATTRIBUTE_LIST_ENDPOINTS["location-size"]).toBe(content.locationSize);
        expect(ATTRIBUTE_LIST_ENDPOINTS["location-sounds"]).toBe(content.locationSounds);
        expect(ATTRIBUTE_LIST_ENDPOINTS["location-temperature"]).toBe(content.locationTemperature);
        expect(ATTRIBUTE_LIST_ENDPOINTS["location-unique-traits"]).toBe(content.locationUniqueTraits);

        expect(ATTRIBUTE_LIST_ENDPOINTS["npc-classes"]).toBe(content.npcClasses);
        expect(ATTRIBUTE_LIST_ENDPOINTS["npc-names"]).toBe(content.npcNames);
        expect(ATTRIBUTE_LIST_ENDPOINTS["npc-races"]).toBe(content.npcRaces);

        expect(ATTRIBUTE_LIST_ENDPOINTS["trap-danger"]).toBe(content.trapDanger);
        expect(ATTRIBUTE_LIST_ENDPOINTS["trap-effect"]).toBe(content.trapEffect);
        expect(ATTRIBUTE_LIST_ENDPOINTS["trap-trigger"]).toBe(content.trapTrigger);
        expect(ATTRIBUTE_LIST_ENDPOINTS["trap-type"]).toBe(content.trapType);

        expect(ATTRIBUTE_LIST_ENDPOINTS["window-condition"]).toBe(content.windowCondition);
        expect(ATTRIBUTE_LIST_ENDPOINTS["window-size"]).toBe(content.windowSize);
        expect(ATTRIBUTE_LIST_ENDPOINTS["window-style"]).toBe(content.windowStyle);
    });

    it("exports the expected messages", () => {
        expect(INVALID_ENDPOINT_MESSAGE).toBe("This endpoint is invalid. Please use a valid endpoint.");
        expect(UNABLE_TO_SET_ATTRIBUTE_MESSAGE).toBe("Unable to set attribute from endpoint:");
    });

    it("contains the expected number of endpoint mappings", () => {
        expect(Object.keys(ATTRIBUTE_LIST_ENDPOINTS)).toHaveLength(29);
    });
});