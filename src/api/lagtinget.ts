import { Member } from '../types/member';

const API_URL = 'https://api.lagtinget.ax/api/persons.json';

export const fetchMembers = async (): Promise<Member[]> => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error('Failed to fetch members');
    }
    const data: Member[] = await response.json();
    // Filter to show only current sitting members (state === "1")
    return data.filter((member: Member) => member.state === "1");
  } catch (error) {
    console.error('Error fetching members:', error);
    throw error;
  }
};