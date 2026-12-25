import React from 'react';
import { Modal, Pressable, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../../core/theme/useTheme';
import LinearBg from '../../../shared/components/LinearBg';
import { createStyles } from '../styles/InsufficientBalanceModal.styles';

type Props = {
  isVisible: boolean;
  onClose: () => void;
  onSwitchToCash: () => void;
  onTopUp: () => void;
  context: 'pre_ride' | 'post_ride';
};

export function InsufficientBalanceModal({ isVisible, onClose, onSwitchToCash, onTopUp, context }: Props) {
  const { t } = useTranslation('payments');
  const { colors } = useTheme();
  const styles = createStyles(colors);

  return (
    <Modal visible={isVisible} transparent animationType="fade" statusBarTranslucent onRequestClose={onClose}>
      <View style={styles.overlay}>
        <LinearBg
          colors={[colors.backgroundSoft, colors.background]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0.8 }}
          style={styles.card}
        >
          <Text style={styles.title}>{t(`wallet.insufficientBalance.${context}.title`)}</Text>
          <Text style={styles.message}>{t(`wallet.insufficientBalance.${context}.message`)}</Text>
          <View style={styles.actionsRow}>
            <Pressable onPress={onSwitchToCash} style={styles.switchButton}>
              <Text style={styles.switchButtonText}>{t('wallet.switchToCash')}</Text>
            </Pressable>
            <Pressable onPress={onTopUp} style={styles.topUpButton}>
              <Text style={styles.topUpButtonText}>{t('wallet.topUpNow')}</Text>
            </Pressable>
          </View>
        </LinearBg>
      </View>
    </Modal>
  );
}