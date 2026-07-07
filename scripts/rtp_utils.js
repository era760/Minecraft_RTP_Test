import { system } from "@minecraft/server";

/**
 * @param {import("@minecraft/server").Player} player
 */
export function teleportRandomly(player) {
    const MIN_XZ = -100000;
    const MAX_XZ = 100000;

    const randomX =
        Math.floor(Math.random() * (MAX_XZ - MIN_XZ + 1)) + MIN_XZ;

    const randomZ =
        Math.floor(Math.random() * (MAX_XZ - MIN_XZ + 1)) + MIN_XZ;

    const spawnY = 250;

    player.sendMessage(
        `§a[RTP] X:${randomX} Y:${spawnY} Z:${randomZ}`
    );

    system.run(() => {
        player.runCommand(
            `tp @s ${randomX} ${spawnY} ${randomZ}`
        );

        player.runCommand(
            `effect @s slow_falling 30 1 true`
        );
    });
}
