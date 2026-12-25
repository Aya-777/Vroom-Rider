import { StyleSheet } from 'react-native';
import { ThemeColors } from '../../../core/theme/theme.types';
import { Radius, Spacing, Typography } from '../../../core/theme/tokens';

export const createStyles = (c: ThemeColors) =>
    StyleSheet.create({
        overlay: {
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.45)',
            justifyContent: 'center',
            alignItems: 'center',
            padding: Spacing.lg,
        },

        card: {
            width: '100%',
            borderRadius: Radius.xl,
            padding: Spacing.lg,
            overflow: 'hidden',
        },

        title: {
            ...Typography.h3,
            color: c.primary,
            textAlign: 'center',
            marginBottom: Spacing.sm,
        },

        message: {
            ...Typography.body,
            color: c.textPrimary,
            textAlign: 'center',
            marginBottom: Spacing.lg,
        },

        actionsRow: {
            flexDirection: 'row',
            gap: 10,
        },

        switchButton: {
            flex: 1,
            minHeight: 44,
            borderWidth: 1,
            borderColor: c.primary,
            borderRadius: Radius.md,
            justifyContent: 'center',
            alignItems: 'center',
            paddingHorizontal: Spacing.sm,
        },

        switchButtonText: {
            color: c.primary,
            fontWeight: '700',
            textAlign: 'center',
        },

        topUpButton: {
            flex: 1,
            minHeight: 44,
            backgroundColor: c.primary,
            borderRadius: Radius.md,
            justifyContent: 'center',
            alignItems: 'center',
            paddingHorizontal: Spacing.sm,
        },

        topUpButtonText: {
            color: c.backgroundSoft,
            fontWeight: '700',
            textAlign: 'center',
        },
    });