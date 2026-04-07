import React from 'react';
import { TouchableOpacity } from 'react-native';
import { List, Avatar } from 'react-native-paper';
import { Member } from '../types/member';

interface MemberItemProps {
  member: Member;
  onPress: () => void;
}

const MemberItem: React.FC<MemberItemProps> = ({ member, onPress }) => {
  // Get initials for fallback avatar
  const initials = `${member.first_name.charAt(0)}${member.last_name.charAt(0)}`.toUpperCase();

  return (
    <TouchableOpacity onPress={onPress}>
      <List.Item
        title={member.name}
        description={`${member.city}, ${member.address}`}
        left={() => (
          member.image?.url ? (
            <Avatar.Image size={40} source={{ uri: member.image.url }} />
          ) : (
            <Avatar.Text size={40} label={initials} />
          )
        )}
      />
    </TouchableOpacity>
  );
};

export default MemberItem;