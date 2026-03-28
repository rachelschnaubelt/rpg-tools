import type { NextApiRequest, NextApiResponse } from "next";
import handler from "./index";
import { ATTRIBUTE_LIST_ENDPOINTS } from "../../constants";
import { getRandomElementFromWeightedList } from "../../utils";

jest.mock("../../constants", () => ({
    ATTRIBUTE_LIST_ENDPOINTS: {
        "npc-names": { Alice: 1, Bob: 1 },
        "npc-races": { Human: 1, Elf: 1 },
        "npc-classes": { Warrior: 1, Mage: 1 },
    },
}));

jest.mock("../../utils", () => ({
    getRandomElementFromWeightedList: jest.fn(),
}));

type JsonResponse = {
    status: jest.Mock;
    json: jest.Mock;
};

describe("npcs/random-weighted handler", () => {
    const mockedGetRandomElementFromWeightedList = getRandomElementFromWeightedList as jest.MockedFunction<
        typeof getRandomElementFromWeightedList
    >;

    afterEach(() => {
        jest.restoreAllMocks();
        mockedGetRandomElementFromWeightedList.mockReset();
    });

    const createRes = (): JsonResponse => {
        const json = jest.fn();
        const status = jest.fn().mockReturnValue({ json });

        return { status, json };
    };

    it("returns a random value for each npc attribute plus level", async () => {
        mockedGetRandomElementFromWeightedList
            .mockReturnValueOnce("Alice")
            .mockReturnValueOnce("Elf")
            .mockReturnValueOnce("Mage");

        jest.spyOn(Math, "random").mockReturnValue(0.5);

        const req = {} as NextApiRequest;
        const res = createRes() as unknown as NextApiResponse;

        await handler(req, res);

        expect(mockedGetRandomElementFromWeightedList).toHaveBeenCalledTimes(3);
        expect(mockedGetRandomElementFromWeightedList).toHaveBeenNthCalledWith(1, ATTRIBUTE_LIST_ENDPOINTS["npc-names"]);
        expect(mockedGetRandomElementFromWeightedList).toHaveBeenNthCalledWith(2, ATTRIBUTE_LIST_ENDPOINTS["npc-races"]);
        expect(mockedGetRandomElementFromWeightedList).toHaveBeenNthCalledWith(3, ATTRIBUTE_LIST_ENDPOINTS["npc-classes"]);

        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({
            name: "Alice",
            race: "Elf",
            class: "Mage",
            level: 10,
        });
    });

    it("sets level to a whole number from 1 to 20", async () => {
        mockedGetRandomElementFromWeightedList
            .mockReturnValueOnce("Bob")
            .mockReturnValueOnce("Human")
            .mockReturnValueOnce("Warrior");

        jest.spyOn(Math, "random").mockReturnValue(0.01);

        const req = {} as NextApiRequest;
        const res = createRes() as unknown as NextApiResponse;

        await handler(req, res);

        expect(res.json).toHaveBeenCalledWith(
            expect.objectContaining({
                level: 1,
            })
        );
    });
});