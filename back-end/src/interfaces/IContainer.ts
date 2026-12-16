import { IProfileRepository } from "./IProfileRepository";
import { IServices } from "./IServices";

export interface IContainer {
    profileRepository: IProfileRepository;
    services: IServices;
}
