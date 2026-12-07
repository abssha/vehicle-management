import { OmitType, PartialType } from "@nestjs/mapped-types";
import { CreateAppointmentDTO } from "./create-appointment.dto";

export class UpdateAppointmentDTO extends PartialType(
    OmitType(CreateAppointmentDTO, ['vehicleId'] as const)
){}