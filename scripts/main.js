import {
    system,
    CommandPermissionLevel,
    CustomCommandStatus
} from "@minecraft/server";
import * as server from "@minecraft/server";

import { teleportRandomly } from "./rtp_utils.js";

// ---プレイヤークールダウン関数---
const cooldowns = new Map();

/**
 * クールダウンをチェックして残り秒数を返す関数
 * @param {string} playerId - プレイヤーのUUID
 * @param {number} cooldownTime - クールダウンの秒数
 * @returns {{canUse: boolean, timeLeft: string}} - 判定結果と残り秒数のオブジェクト
 */
function checkCooldown(playerId, cooldownTime) {
    const now = Date.now();
    const cooldownMS = cooldownTime * 1000;

    if (cooldowns.has(playerId)) {
        const lastUsed = cooldowns.get(playerId);
        const timePassed = now - lastUsed;

        if (timePassed < cooldownMS) {
            const timeLeft = (cooldownMS - timePassed) / 1000;
            return { canUse: false, timeLeft: timeLeft.toFixed(1) };
        }
    }

    cooldowns.set(playerId, now);
    return { canUse: true, timeLeft: "0.0" };
}
// ---プレイヤークールダウン関数終わり---

const warpArgs = ["rtp", "shigen", "hub", "lobby"];
const waitTime = 5;

system.beforeEvents.startup.subscribe(ev => {
    ev.customCommandRegistry.registerEnum("haruneko:warparg", warpArgs);
    ev.customCommandRegistry.registerCommand(
        {
            name: "haruneko:warp",
            description: "指定した場所にテレポートします",
            permissionLevel: CommandPermissionLevel.Any,
            cheatsRequired: false,
            mandatoryParameters: [
                {
                    name: "haruneko:warparg",
                    type: server.CustomCommandParamType.Enum
                }
            ],
            optionalParameters: []
        },
        (origin, arg1) => {
            const player = origin.sourceEntity;
            if (!player) return { status: CustomCommandStatus.Failure, message: "プレイヤーのみ実行できます" };
            if (!warpArgs.includes(arg1)) {
                return { status: CustomCommandStatus.Failure, message: "§cエラー: 正しい引数を指定してください。" };
            };
            const cooldownResult = checkCooldown(player.id, waitTime);
            if (!cooldownResult.canUse) {
                return {
                    status: CustomCommandStatus.Failure,
                    message: `§cエラー: クールダウン中です。あと ${cooldownResult.timeLeft} 秒待ってください。`
                };
            }
            switch (arg1) {
                case "rtp":
                case "shigen":
                    teleportRandomly(player); //一旦rtpもshigenも同じ処理にしておく
                    break;
                case "hub":
                case "lobby":
                    break; //一旦hubとlobbyは何もしない
                default:
                    return { status: CustomCommandStatus.Failure, message: "§cエラー: 正しい引数を指定してください。" };
            }
        }
    )

    ev.customCommandRegistry.registerCommand(
        {
            name: "haruneko:shigen",
            description: "資源ワールドのRTP（ショートカット）",
            permissionLevel: CommandPermissionLevel.Any,
            cheatsRequired: false,
            mandatoryParameters: [],
            optionalParameters: []
        },
        (origin) => {
            const player = origin.sourceEntity;

            if (!player) {
                return {
                    status: CustomCommandStatus.Failure,
                    message: "プレイヤーのみ実行できます"
                };
            }

            const cooldownResult = checkCooldown(player.id, waitTime);
            if (!cooldownResult.canUse) {
                return {
                    status: CustomCommandStatus.Failure,
                    message: `§cエラー: クールダウン中です。あと ${cooldownResult.timeLeft} 秒待ってください。`
                };
            }
            
            teleportRandomly(player); // rtpと同じ処理にしておく

            return {
                status: CustomCommandStatus.Success
            };
        }
    );

    ev.customCommandRegistry.registerCommand(
        {
            name: "haruneko:hub",
            description: "ハブにテレポートします（ショートカット）",
            permissionLevel: CommandPermissionLevel.Any,
            cheatsRequired: false,
            mandatoryParameters: [],
            optionalParameters: []
        },
        (origin) => {
            const player = origin.sourceEntity;
            if (!player) return { status: CustomCommandStatus.Failure, message: "プレイヤーのみ実行できます" };
            const cooldownResult = checkCooldown(player.id, waitTime);
            if (!cooldownResult.canUse) {
                return {
                    status: CustomCommandStatus.Failure,
                    message: `§cエラー: クールダウン中です。あと ${cooldownResult.timeLeft} 秒待ってください。`
                };
            }

            // 一旦何もしない
            return { status: CustomCommandStatus.Success };
        }
    )
});
