import type { Player, SectionId } from '../../shared/types/domain';
import { withHoverPhoto } from '../../shared/utils/hoverPhoto';
import { getSectionContent } from './apiClient';

export async function getTeamData(section: SectionId): Promise<Player[]> {
  const players = await getSectionContent<Player[]>(section, 'players');

  return players.map(withHoverPhoto);
}
