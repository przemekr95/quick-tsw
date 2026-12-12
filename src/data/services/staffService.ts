import type { SectionId, StaffMember } from '../../shared/types/domain';
import { withHoverPhoto } from '../../shared/utils/hoverPhoto';
import staffMezczyzni from '../mocks/staff.mezczyzni.json';

const staffBySection: Record<SectionId, StaffMember[]> = {
  mezczyzni: staffMezczyzni as StaffMember[],
};

export async function getStaffData(section: SectionId): Promise<StaffMember[]> {
  return Promise.resolve(staffBySection[section].map(withHoverPhoto));
}
