import { SharedRandom } from '@daneren2005/shared-memory-ecs';
import type { EntityWorkerSystemWorld } from '@daneren2005/shared-memory-ecs';

export function createTestWorld(gameTime = 0, elapsedTime = 1): EntityWorkerSystemWorld {
	return {
		gameTime,
		elapsedTime,
		getString: () => '',
		random: new SharedRandom(new Uint32Array(new SharedArrayBuffer(4 * Uint32Array.BYTES_PER_ELEMENT))),
	};
}
