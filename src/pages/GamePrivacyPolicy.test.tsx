import React from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import GamePrivacyPolicy from './GamePrivacyPolicy';

test('renders the local-only policy heading and body for a game with no backend', () => {
  render(<GamePrivacyPolicy gameName="Helicopter Game" dataPractices="local-only" />);
  expect(
    screen.getByRole('heading', { name: 'Helicopter Game Privacy Policy' })
  ).toBeInTheDocument();
  expect(
    screen.getByText(/does not currently collect any personal information/i)
  ).toBeInTheDocument();
  expect(screen.getByText(/biszaaltech@gmail\.com/)).toBeInTheDocument();
});

test('renders the online-multiplayer policy content for a game with a backend', () => {
  render(<GamePrivacyPolicy gameName="Ludo Game" dataPractices="online-multiplayer" />);
  expect(
    screen.getByRole('heading', { name: 'Ludo Game Privacy Policy' })
  ).toBeInTheDocument();
  expect(screen.getByText(/anonymous account/i)).toBeInTheDocument();
  expect(screen.getByText(/choose a username/i)).toBeInTheDocument();
  expect(screen.getByText(/uses Supabase/)).toBeInTheDocument();
});

test('keeps section numbering contiguous in both variants', () => {
  const numbering = (): string[] =>
    screen
      .getAllByRole('heading', { level: 2 })
      .map((h) => (h.textContent ?? '').split('.')[0]);

  const { unmount } = render(
    <GamePrivacyPolicy gameName="Helicopter Game" dataPractices="local-only" />
  );
  // No retention section for a game that stores nothing off-device.
  expect(numbering()).toEqual(['1', '2', '3', '4', '5', '6', '7', '8']);
  unmount();

  render(<GamePrivacyPolicy gameName="Ludo Game" dataPractices="online-multiplayer" />);
  expect(numbering()).toEqual(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10']);
  cleanup();

  // A leaderboard keeps data on our servers too, so it earns the same section.
  render(<GamePrivacyPolicy gameName="Helicopter Game" dataPractices="online-leaderboard" />);
  expect(numbering()).toEqual(['1', '2', '3', '4', '5', '6', '7', '8', '9']);
});

test('renders the leaderboard policy for a game whose only backend is a public board', () => {
  render(
    <GamePrivacyPolicy
      gameName="Helicopter Game"
      storeName="Helicopter Game: Cave Edition"
      dataPractices="online-leaderboard"
      lastUpdated="August 19, 2026"
    />
  );

  // The store listing title, so a reviewer can match the policy to the app.
  expect(
    screen.getByText(/develops Helicopter Game \(listed on the App Store as "Helicopter Game: Cave Edition"\)/)
  ).toBeInTheDocument();

  // Opt-in, what a username is, and what a submitted run carries.
  expect(screen.getByText(/Playing Helicopter Game collects nothing/)).toBeInTheDocument();
  expect(screen.getByText(/taking part is your choice/)).toBeInTheDocument();
  expect(screen.getByText(/3 to 16 letters, numbers, or\s+underscores/)).toBeInTheDocument();
  expect(screen.getByText(/never claim a username, nothing about your play leaves your device/))
    .toBeInTheDocument();

  // Supabase is the only processor, and the removal route is spelled out.
  expect(screen.getByRole('link', { name: 'Supabase' })).toHaveAttribute(
    'href',
    'https://supabase.com/privacy'
  );
  expect(screen.getByText(/no analytics or\s+tracking services, and no in-app purchases/))
    .toBeInTheDocument();
  expect(screen.getAllByRole('link', { name: 'biszaaltech@gmail.com' }).length).toBeGreaterThan(0);

  // None of the multiplayer game's disclosures leak into this variant.
  expect(screen.queryByText(/AdMob/)).not.toBeInTheDocument();
  expect(screen.queryByText(/RevenueCat/)).not.toBeInTheDocument();
  expect(screen.queryByText(/push token/)).not.toBeInTheDocument();
});

test('discloses ads and in-app purchases when those flags are set (Ludo)', () => {
  render(
    <GamePrivacyPolicy
      gameName="Ludo Game"
      dataPractices="online-multiplayer"
      hasAds
      hasInAppPurchases
    />
  );
  // Advertising via Google AdMob, with the UMP consent + ATT disclosure.
  expect(screen.getByText(/shows ads through Google AdMob/)).toBeInTheDocument();
  expect(screen.getByText(/User Messaging Platform/)).toBeInTheDocument();
  // In-app purchases handled by the stores via RevenueCat.
  expect(screen.getByText(/managed through RevenueCat/)).toBeInTheDocument();
  // Optional saved account (email/password) is disclosed.
  expect(screen.getByText(/email address and password/)).toBeInTheDocument();
});

test('discloses push notifications, retention, and account recovery (Ludo)', () => {
  render(
    <GamePrivacyPolicy
      gameName="Ludo Game"
      dataPractices="online-multiplayer"
      hasAds
      hasInAppPurchases
      hasPushNotifications
      lastUpdated="August 16, 2026"
    />
  );
  expect(screen.getByText(/Last updated: August 16, 2026/)).toBeInTheDocument();
  // The push token, who it goes to, and how to stop it.
  expect(screen.getByText(/store a push token/)).toBeInTheDocument();
  expect(screen.getByText(/Expo's push notification service/)).toBeInTheDocument();
  // Stated once where the token is described, once under the player's choices.
  // Under the name it has in the game now, and the one older versions use.
  expect(screen.getAllByText(/Settings › Invites/)).toHaveLength(2);
  expect(screen.getAllByText(/Settings › Notifications in older versions/)).toHaveLength(2);
  // A reinstall recovers the same account, so say where the token lives.
  expect(screen.getByText(/iOS Keychain or\s+Android Keystore/)).toBeInTheDocument();
  // Retention windows and in-app deletion.
  expect(
    screen.getByRole('heading', { name: '7. How Long We Keep Your Data' })
  ).toBeInTheDocument();
  // Retention windows must track the reaper in migration 0038, not the 0021 ones.
  expect(screen.getByText(/moves are removed 24 hours after they are played/)).toBeInTheDocument();
  expect(screen.getByText(/finished games 7 days\s+after they end/)).toBeInTheDocument();
  expect(screen.getByText(/within 15 minutes for a quick match/)).toBeInTheDocument();
  expect(screen.getByText(/at the bottom of Settings \(in older\s+versions, at the bottom of the Account screen\)/)).toBeInTheDocument();
});

test('discloses the country flag and referrals only when those flags are set (Ludo)', () => {
  render(
    <GamePrivacyPolicy gameName="Ludo Game" dataPractices="online-multiplayer" hasCountryFlags hasReferrals />
  );
  // Country: a two-letter code shown to other players, from the network, never an IP or a
  // precise location, and a switch that hides it and deletes it.
  expect(screen.getByText(/two-letter code/)).toBeInTheDocument();
  expect(screen.getByText(/never keep\s+your city or your exact location/)).toBeInTheDocument();
  expect(screen.getByText(/Settings › My flag\s+\(Show my country flag in older versions\)/)).toBeInTheDocument();
  // Referrals: who invited whom, recorded so both players can be rewarded.
  expect(screen.getByText(/record that they invited you/)).toBeInTheDocument();
  cleanup();

  render(<GamePrivacyPolicy gameName="Ludo Game" dataPractices="online-multiplayer" />);
  expect(screen.queryByText(/two-letter code/)).not.toBeInTheDocument();
  expect(screen.queryByText(/record that they invited you/)).not.toBeInTheDocument();
});

test('discloses the install source and device check only when that flag is set (Ludo)', () => {
  render(<GamePrivacyPolicy gameName="Ludo Game" dataPractices="online-multiplayer" hasInstallAttribution />);
  // Install source: the campaign fields from Google Play, and a friend's code.
  expect(screen.getByText(/which link brought you to Google Play/)).toBeInTheDocument();
  // Device check: a one-way fingerprint of a device identifier, used only against reward abuse.
  expect(screen.getByText(/one-way scrambled form/)).toBeInTheDocument();
  expect(screen.getByText(/never for advertising/)).toBeInTheDocument();
  cleanup();

  render(<GamePrivacyPolicy gameName="Ludo Game" dataPractices="online-multiplayer" />);
  expect(screen.queryByText(/which link brought you to Google Play/)).not.toBeInTheDocument();
  expect(screen.queryByText(/one-way scrambled form/)).not.toBeInTheDocument();
});

test('discloses the anonymous offline-game counts only when that flag is set (Ludo)', () => {
  render(<GamePrivacyPolicy gameName="Ludo Game" dataPractices="online-multiplayer" hasOfflinePlayCounts />);
  expect(screen.getByText(/count\s+of each finished day's offline games/)).toBeInTheDocument();
  expect(screen.getByText(/no account,\s+device identifier or time of day/)).toBeInTheDocument();
  cleanup();

  render(<GamePrivacyPolicy gameName="Ludo Game" dataPractices="online-multiplayer" />);
  expect(screen.queryByText(/count\s+of each finished day's offline games/)).not.toBeInTheDocument();
});

test('discloses Apple/Google saving, crash reports and opt-in events only when flagged (Ludo)', () => {
  render(
    <GamePrivacyPolicy
      gameName="Ludo Game"
      dataPractices="online-multiplayer"
      hasProviderSignIn
      hasCrashReporting
      hasOptInAnalytics
    />,
  );
  expect(screen.getByText(/link your Apple or Google account/)).toBeInTheDocument();
  expect(screen.getByText(/never see your Apple or Google password/)).toBeInTheDocument();
  expect(screen.getByText(/sends an error report to Sentry/)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Sentry' })).toBeInTheDocument();
  expect(screen.getByText(/it is off unless you turn it\s+on/)).toBeInTheDocument();
  expect(screen.getByText(/deleted after 90 days/)).toBeInTheDocument();
  cleanup();

  render(<GamePrivacyPolicy gameName="Ludo Game" dataPractices="online-multiplayer" />);
  expect(screen.getByText(/you provide an email address and password/)).toBeInTheDocument();
  expect(screen.queryByText(/link your Apple or Google account/)).not.toBeInTheDocument();
  expect(screen.queryByText(/Sentry/)).not.toBeInTheDocument();
  expect(screen.queryByText(/Help improve/)).not.toBeInTheDocument();
});

test('gives the online policy legal bases, sign-in records, encryption and the ICO right', () => {
  render(
    <GamePrivacyPolicy
      gameName="Ludo Game"
      dataPractices="online-multiplayer"
      hasAds
      hasPushNotifications
      hasCountryFlags
      hasInstallAttribution
      hasOfflinePlayCounts
      hasCrashReporting
      hasOptInAnalytics
    />,
  );
  expect(screen.getByRole('heading', { name: /Legal Bases/ })).toBeInTheDocument();
  expect(
    screen.getByText(/finding and fixing errors \(error reports\), showing your country flag, which you can turn off, seeing which links bring players to the game and counting offline games anonymously\. We use only/),
  ).toBeInTheDocument();
  expect(
    screen.getByText(/notifications, personalized ads \(where you allow them\) and the optional Help improve Ludo Game events\. You can withdraw/),
  ).toBeInTheDocument();
  expect(screen.getByText(/records\s+the IP address the request came from/)).toBeInTheDocument();
  expect(screen.getByText(/your approximate\s+location \(worked out from your IP address\)/)).toBeInTheDocument();
  expect(screen.getByText(/encrypted in transit \(HTTPS\/TLS\)/)).toBeInTheDocument();
  expect(screen.getByText(/Frankfurt, Germany/)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'ico.org.uk' })).toBeInTheDocument();
  // The flag paragraph must no longer claim the IP address is never stored.
  expect(screen.queryByText(/never store\s+your IP address/)).not.toBeInTheDocument();
  cleanup();

  render(<GamePrivacyPolicy gameName="Helicopter Game" dataPractices="local-only" />);
  expect(screen.queryByRole('heading', { name: /Legal Bases/ })).not.toBeInTheDocument();
  expect(screen.queryByText(/Frankfurt/)).not.toBeInTheDocument();
  expect(screen.queryByRole('link', { name: 'ico.org.uk' })).not.toBeInTheDocument();
});

test('leaves the local-only policy untouched by the online-game flags', () => {
  render(<GamePrivacyPolicy gameName="Helicopter Game" dataPractices="local-only" />);
  expect(screen.getByText(/Last updated: July 28, 2026/)).toBeInTheDocument();
  expect(screen.queryByText(/push token/)).not.toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: /How Long We Keep Your Data/ })).not.toBeInTheDocument();
});

test('links to the deletion page only for a game that has one', () => {
  const { unmount } = render(
    <GamePrivacyPolicy
      gameName="Ludo Game"
      dataPractices="online-multiplayer"
      deleteAccountPath="/games/ludo/delete-account"
    />
  );
  expect(screen.getByRole('link', { name: 'account deletion page' })).toHaveAttribute(
    'href',
    '/games/ludo/delete-account'
  );
  unmount();

  // A game without its own deletion page must not borrow another game's link.
  render(<GamePrivacyPolicy gameName="Ludo Game" dataPractices="online-multiplayer" />);
  expect(screen.queryByRole('link', { name: 'account deletion page' })).not.toBeInTheDocument();
});

test('describes Cascade\'s anonymous account, synced results and daily board accurately', () => {
  render(
    <GamePrivacyPolicy
      gameName="Cascade"
      storeName="Cascade: Colour Sorting"
      dataPractices="online-sync"
      hasLocalReminders
      contactEmail="biszaalgames@gmail.com"
      lastUpdated="November 19, 2026"
    />
  );
  expect(
    screen.getByText(/develops Cascade \(listed on the App Store as "Cascade: Colour Sorting"\)/)
  ).toBeInTheDocument();

  // What is created and what is stored.
  expect(screen.getByText(/creates an anonymous\s+account for you/)).toBeInTheDocument();
  expect(screen.getByText(/"Player 1234"/)).toBeInTheDocument();
  expect(screen.getByText(/best number of moves, your star rating/)).toBeInTheDocument();
  // Since 1.1.0 the backend is the shared US East project, and the transfer is disclosed.
  expect(screen.getByText(/database is hosted in the United States/)).toBeInTheDocument();
  expect(screen.getByText(/standard contractual clauses/)).toBeInTheDocument();
  expect(screen.queryByText(/Ireland/)).not.toBeInTheDocument();

  // Cascade has no username to claim and no server-side score check; neither may be claimed.
  expect(screen.queryByText(/pick a username/)).not.toBeInTheDocument();
  expect(screen.queryByText(/server-side checks/)).not.toBeInTheDocument();
  expect(screen.queryByText(/does not currently collect any personal information/)).not.toBeInTheDocument();

  // Deletion is in the app (App Store guideline 5.1.1(v)), with email kept for players who
  // have already removed the game.
  expect(screen.getByText(/Settings › Delete my data/)).toBeInTheDocument();
  expect(screen.getByText(/If you no longer have the game installed/)).toBeInTheDocument();

  // Its own inbox, in the deletion route and the contact block, and not the company one.
  expect(screen.getAllByRole('link', { name: 'biszaalgames@gmail.com' }).length).toBeGreaterThan(0);
  expect(screen.getByText(/Email: biszaalgames@gmail\.com/)).toBeInTheDocument();
  expect(screen.queryByText(/biszaaltech@gmail\.com/)).not.toBeInTheDocument();

  // Stored off-device, so it earns the retention section and numbering stays contiguous.
  expect(screen.getByRole('heading', { name: /How Long We Keep Your Data/ })).toBeInTheDocument();
  expect(
    screen.getAllByRole('heading', { level: 2 }).map((h) => (h.textContent ?? '').split('.')[0])
  ).toEqual(['1', '2', '3', '4', '5', '6', '7', '8', '9']);

  // The 1.1.0 reminder is a local notification: described as such, with how to turn it off.
  expect(screen.getByRole('heading', { name: 'Reminders' })).toBeInTheDocument();
  expect(screen.getByText(/there is no push server/)).toBeInTheDocument();
  expect(screen.getByText(/never asks for this permission until you turn the reminder on/)).toBeInTheDocument();
  expect(screen.getByText(/turn the daily reminder off at any time/)).toBeInTheDocument();
  // Streak and records are worked out on the device, so the policy says they stay there.
  expect(screen.getByText(/daily streak, and\s+records never leave your device/)).toBeInTheDocument();

  // None of the other games' disclosures leak in.
  expect(screen.queryByText(/AdMob/)).not.toBeInTheDocument();
  expect(screen.queryByText(/RevenueCat/)).not.toBeInTheDocument();
  expect(screen.queryByText(/push token/)).not.toBeInTheDocument();
  expect(screen.queryByText(/Expo's push notification service/)).not.toBeInTheDocument();
});

test('describes local reminders only for a game that schedules them', () => {
  const { unmount } = render(
    <GamePrivacyPolicy gameName="Ludo Game" dataPractices="online-multiplayer" hasPushNotifications />
  );
  expect(screen.queryByRole('heading', { name: 'Reminders' })).not.toBeInTheDocument();
  expect(screen.queryByText(/daily reminder/)).not.toBeInTheDocument();
  unmount();

  render(<GamePrivacyPolicy gameName="Helicopter Game" dataPractices="online-leaderboard" />);
  expect(screen.queryByRole('heading', { name: 'Reminders' })).not.toBeInTheDocument();
  expect(screen.queryByText(/daily reminder/)).not.toBeInTheDocument();
});
