import { StyleSheet, View } from 'react-native';
import { formatPhoneDisplay, type JobContact } from '@can-nguoi/shared';
import { AppText } from '@/components/app-text';
import { Banner } from '@/components/banner';
import { TEST_IDS } from '@/constants/test-ids';
import { SPACING } from '@/theme/tokens';
import { useContactActions } from '../hooks/use-contact-actions';
import { buildContactLinks } from '../lib/contact-links';
import { ContactChannels } from './contact-channels';

interface ContactDetailsProps {
  jobId: string;
  contact: JobContact;
}

const styles = StyleSheet.create({ box: { gap: SPACING.md } });

export function ContactDetails({ jobId, contact }: ContactDetailsProps) {
  const { openChannel, openError } = useContactActions(jobId);
  return (
    <View style={styles.box}>
      {contact.phone ? (
        <AppText variant="screenTitle" testID={TEST_IDS.contactPhone}>
          {formatPhoneDisplay(contact.phone)}
        </AppText>
      ) : null}
      {openError ? <Banner text={openError} /> : null}
      <ContactChannels links={buildContactLinks(contact)} onOpen={openChannel} />
    </View>
  );
}
