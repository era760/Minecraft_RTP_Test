import {
    system,
    CommandPermissionLevel,
    CustomCommandStatus
} from "@minecraft/server";

import { teleportRandomly } from "./rtp_utils.js";

system.beforeEvents.startup.subscribe(({ customCommandRegistry }) => {

    customCommandRegistry.registerCommand(
        {
            name: "haruneko:rtp",
            description: "ランダムテレポート",
            permissionLevel: CommandPermissionLevel.Any,
            cheatsRequired: false
        },
        (origin) => {
            const player = origin.sourceEntity;

            if (!player) {
                return {
                    status: CustomCommandStatus.Failure,
                    message: "プレイヤーのみ実行できます"
                };
            }

            teleportRandomly(player);

            return {
                status: CustomCommandStatus.Success,
                message: "RTP実行"
            };
        }
    );

    customCommandRegistry.registerCommand(
        {
            name: "haruneko:shigen",
            description: "資源ワールドRTP",
            permissionLevel: CommandPermissionLevel.Any,
            cheatsRequired: false
        },
        (origin) => {
            const player = origin.sourceEntity;

            if (!player) {
                return {
                    status: CustomCommandStatus.Failure,
                    message: "プレイヤーのみ実行できます"
                };
            }

            teleportRandomly(player);

            return {
                status: CustomCommandStatus.Success,
                message: "資源RTP実行"
            };
        }
    );
});