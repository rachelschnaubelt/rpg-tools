import handler from "./[attributeId]";
import { ATTRIBUTE_LIST_ENDPOINTS, INVALID_ENDPOINT_MESSAGE } from "../../constants";
import { getValidEndpoints } from "../../utils";

jest.mock("../../utils", () => ({
    getValidEndpoints: jest.fn(),
}));

describe("[attributeId] handler", () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    it("returns a random key from the matching attribute list", () => {
        jest.spyOn(Math, "random").mockReturnValue(0);

        const req = {
            query: { attributeId: "item-type" },
        } as never;

        const json = jest.fn();
        const status = jest.fn().mockReturnValue({ json });
        const res = {
            status,
        } as never;

        handler(req, res);

        expect(status).toHaveBeenCalledWith(200);
        expect(json).toHaveBeenCalledWith(Object.keys(ATTRIBUTE_LIST_ENDPOINTS["item-type"])[0]);
    });

    it("returns a 404 with valid endpoints for an invalid attribute id", () => {
        const validEndpoints = ["creature-type", "item-type"];
        (getValidEndpoints as jest.Mock).mockReturnValue(validEndpoints);

        const req = {
            query: { attributeId: "not-a-real-endpoint" },
        } as never;

        const json = jest.fn();
        const status = jest.fn().mockReturnValue({ json });
        const res = {
            status,
        } as never;

        handler(req, res);

        expect(getValidEndpoints).toHaveBeenCalledWith(ATTRIBUTE_LIST_ENDPOINTS);
        expect(status).toHaveBeenCalledWith(404);
        expect(json).toHaveBeenCalledWith({
            message: INVALID_ENDPOINT_MESSAGE,
            validEndpoints,
        });
    });

    it("returns a 404 when attributeId is missing or not a string", () => {
        (getValidEndpoints as jest.Mock).mockReturnValue([]);

        const req = {
            query: {},
        } as never;

        const json = jest.fn();
        const status = jest.fn().mockReturnValue({ json });
        const res = {
            status,
        } as never;

        handler(req, res);

        expect(status).toHaveBeenCalledWith(404);
        expect(json).toHaveBeenCalledWith({
            message: INVALID_ENDPOINT_MESSAGE,
            validEndpoints: [],
        });
    });
});