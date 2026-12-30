import React from 'react';
import './LegalPages.css';

interface GamePrivacyPolicyProps {
  gameName: string;
  /** Store listing title, when it differs from the name used elsewhere on this site. */
  storeName?: string;
  dataPractices: 'local-only' | 'online-multiplayer' | 'online-leaderboard' | 'online-sync';
  /** Serves ads through Google AdMob (advertising identifier, consent, ATT). */
  hasAds?: boolean;
  /** Sells optional in-app purchases (processed by the app stores via RevenueCat). */
  hasInAppPurchases?: boolean;
  /** Registers a device push token to deliver room invites and friend requests. */
  hasPushNotifications?: boolean;
  /**
   * Schedules an opt-in reminder as a LOCAL notification: made and delivered by the device,
   * with no push token, no server and nothing sent anywhere. Never combine with the push
   * wording above, which describes a token held on our servers.
   */
  hasLocalReminders?: boolean;
  /** Shows each player's country, as a flag beside their name, to other players. */
  hasCountryFlags?: boolean;
  /** Records who invited whom, so both players can be rewarded. */
  hasReferrals?: boolean;
  /** Keeps where an Android install came from, and a hashed device ID for the referral abuse check. */
  hasInstallAttribution?: boolean;
  /** Sends a daily count of games played offline (vs the computer, pass & play), with nothing that identifies the player. */
  hasOfflinePlayCounts?: boolean;
  /** A guest can save the account by linking Apple or Google, as well as by email and password. */
  hasProviderSignIn?: boolean;
  /** Sends crash and error reports to Sentry (no IP, anonymous account id only). */
  hasCrashReporting?: boolean;
  /** Off-by-default "Help improve" switch that records gameplay events against the account. */
  hasOptInAnalytics?: boolean;
  /** Path to this game's account deletion page, when it has one (Play requires it). */
  deleteAccountPath?: string;
  /** Shown to players; only bump it for the game whose practices actually changed. */
  lastUpdated?: string;
  /** Where players write to, when a game has its own inbox rather than the company one. */
  contactEmail?: string;
}

/** "a", "a and b", "a, b and c". */
const joinList = (items: string[]): string =>
  items.length <= 1 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;

const GamePrivacyPolicy: React.FC<GamePrivacyPolicyProps> = ({
  gameName,
  storeName,
  dataPractices,
  hasAds = false,
  hasInAppPurchases = false,
  hasPushNotifications = false,
  hasLocalReminders = false,
  hasCountryFlags = false,
  hasReferrals = false,
  hasInstallAttribution = false,
  hasOfflinePlayCounts = false,
  hasProviderSignIn = false,
  hasCrashReporting = false,
  hasOptInAnalytics = false,
  deleteAccountPath,
  lastUpdated = 'July 28, 2026',
  contactEmail = 'biszaaltech@gmail.com',
}) => {
  const isOnline = dataPractices === 'online-multiplayer';
  // One public leaderboard and nothing else: no friends, currency, invites,
  // ads, purchases or push, so the multiplayer wording would overstate it.
  const isLeaderboard = dataPractices === 'online-leaderboard';
  // An anonymous account made on first launch that backs up results and enters the daily
  // board. Unlike the leaderboard variant there is no username to claim and no server-side
  // score check, so that variant's wording would overstate both.
  const isSync = dataPractices === 'online-sync';

  // Sections are numbered as they render, so a section that only applies to one
  // variant (data retention, below) doesn't leave a gap in the other.
  let sectionNumber = 0;
  const next = () => (sectionNumber += 1);

  return (
    <main id="main" className="legal-page">
      <div className="legal-container">
        <h1>{gameName} Privacy Policy</h1>
        <p className="last-updated">Last updated: {lastUpdated}</p>

        <section>
          <h2>{next()}. Introduction</h2>
          <p>
            Bishal Aryal, trading as Biszaal Tech ("we," "our," or "us") develops {gameName}
            {storeName ? ` (listed on the App Store as "${storeName}")` : ''}. This privacy policy
            explains what information {gameName} collects (if any), how it is used, and your
            rights regarding that information.
          </p>
        </section>

        <section>
          <h2>{next()}. Information We Collect</h2>
          {isOnline ? (
            <>
              <p>
                To play {gameName} online with other players, we create an anonymous account for
                you. By default this account is not linked to your name, email address, or phone
                number.
              </p>
              <p>
                You choose a username (up to 20 characters) and an avatar, both of which are
                visible to other players you interact with. Usernames are unique, and other players
                can find you by entering your exact username or the friend code shown in the game —
                so please don't use your full name or anything else you would rather not share.
                Your username can be changed once.
              </p>
              <p>
                If you add friends within the game, we store the connection between your account
                and theirs, along with the status of that request, and your friends can see when
                you were last active in the game. If you invite someone to a game room, we store
                the room code, the entry stake, and both accounts involved until the invite is
                accepted, declined, or expires.
              </p>
              {hasCountryFlags && (
                <p>
                  We also keep the country you play from, as a two-letter code (for example "NP"
                  for Nepal), and show it as a small flag next to your username to other players.
                  We work it out from your network connection when you use the game, and never keep
                  your city or your exact location. You can hide your flag in Settings › My flag
                  (Show my country flag in older versions), which also deletes the stored country.
                </p>
              )}
              {hasReferrals && (
                <p>
                  If you join {gameName} through a friend's code or a friend's room within your
                  first day, we record that they invited you, so the game can give you both coins
                  once you have played. That link is kept for as long as both accounts exist.
                </p>
              )}
              {hasInstallAttribution && (
                <>
                  <p>
                    On Android, when you first open {gameName} we record which link brought you to
                    Google Play: the campaign labels on that link (for example "website" or
                    "invite") and, if a friend shared it, their friend code. We use this to see which
                    ways of finding the game work and to credit the friend who invited you. It is
                    kept with your account.
                  </p>
                  <p>
                    We also record an identifier for your device, in a one-way scrambled form that
                    cannot be turned back into the original. On Android this is derived from the
                    device's Android ID; on iOS it is a random value the game creates. It is used only
                    to stop one phone from collecting the same invite reward, or the first-game reward,
                    more than once, never for advertising and never shared. It is kept with your account
                    and deleted with it, except that a phone which has received the first-game reward
                    stays marked, with no link to any account, so it cannot receive it again.
                  </p>
                </>
              )}
              {hasOfflinePlayCounts && (
                <p>
                  Games against the computer and pass-and-play games run entirely on your device.
                  So that we can see how much the game is played this way, the game sends us a count
                  of each finished day's offline games the next time it has a connection: the date, the kind of game, the
                  rules and number of players, how many were started and finished, whether the
                  device is iOS or Android, and the app version. The report carries no account,
                  device identifier or time of day, and a new random report number is used each day,
                  so the counts cannot be linked to you or to each other. Because they cannot be
                  traced to anyone, they are kept as anonymous totals and are not part of your
                  account.
                </p>
              )}
              {hasOptInAnalytics && (
                <p>
                  If you turn on Settings › Help improve (it is off unless you turn it on), we also record a short list of gameplay events against your account: when a
                  session starts, when a match starts and finishes, when you cancel a search, reconnect, share or
                  join an invite, and when a purchase or rewarded ad is delivered. These record
                  what happened and when, and nothing else: no chat, no names, and no advertising
                  identifier. Turning the setting off stops this and deletes the events already
                  recorded.
                </p>
              )}
              <p>
                {gameName} includes in-game virtual currencies (coins and gems) and cosmetic items.
                We store your balances, the items and entitlements linked to your account, your
                daily-bonus streak, and a record of rewarded ads you have chosen to watch so that
                daily reward limits can be applied fairly.
              </p>
              {hasPushNotifications && (
                <p>
                  If you allow notifications, we store a push token issued by your device's
                  operating system, which platform it came from (iOS or Android), and the account it
                  belongs to, so we can tell you when a friend invites you to a room or sends you a
                  friend request. We ask for permission at the point it becomes useful rather than
                  at first launch, and the game works normally if you decline. Turning invites off
                  in the game (Settings › Invites, or Settings › Notifications in older versions)
                  deletes the token from our servers.
                </p>
              )}
              <p>
                Saving your account is optional. If you choose to save it — so your progress carries
                to a new device —{' '}
                {hasProviderSignIn ? (
                  <>
                    you either link your Apple or Google account, or provide an email address and
                    password, which we store so you can sign back in. When you link Apple or Google,
                    we receive an identifier for that account and the email address it shares with
                    us (Apple lets you share a private relay address instead of your real one); we
                    never see your Apple or Google password.
                  </>
                ) : (
                  <>
                    you provide an email address and password, which we store so you can sign back
                    in.
                  </>
                )}{' '}
                You can otherwise keep playing as a guest indefinitely without
                providing them. So that reinstalling the game doesn't cost you your progress, a
                sign-in token is also kept in your device's secure storage (the iOS Keychain or
                Android Keystore). On iOS that storage can outlive deleting the app, which means
                reinstalling returns you to the same account rather than a new one; deleting your
                account in the game clears it.
              </p>
              <p>
                Each time the game signs you in, including as a guest, our sign-in service records
                the IP address the request came from and the app's user-agent text, which names the
                app and your device's operating system. We use this to keep accounts secure and to
                spot abuse. It is kept with that sign-in session until you sign out or delete your
                account.
              </p>
              {hasAds && (
                <p>
                  When ads are shown, our advertising partner (Google AdMob) may access your
                  device's advertising identifier and limited device, network, and usage
                  information to deliver and measure those ads. See "Third-Party Services" below,
                  including the choices available to you.
                </p>
              )}
              <p>
                Local, pass-and-play games on a single device do not require an account and are
                never transmitted to us.
              </p>
            </>
          ) : isSync ? (
            <>
              <p>
                The first time {gameName} opens with an internet connection, it creates an anonymous
                account for you. There is no sign-up: the account holds no email address, name, or
                phone number, and exists only so your results can be backed up and entered on the
                daily leaderboard.
              </p>
              <p>
                Each account is given a player name made from a random number, such as
                "Player 1234". You don't choose it and it contains nothing about you. It is shown
                beside your result on the daily leaderboard.
              </p>
              <p>
                For every level you solve, we store your best number of moves, your star rating,
                and your fastest time. For the daily puzzle, we store your number of moves and
                your time for that day. Results you finish while offline are kept on your device
                and sent the next time the game connects. Your settings, hints, daily streak, and
                records never leave your device.
              </p>
              <p>
                The account lives on your device — there is no password and nothing to sign in
                with. Deleting the game loses it, and reinstalling starts a new one.
              </p>
            </>
          ) : isLeaderboard ? (
            <>
              <p>
                Playing {gameName} collects nothing. Your settings, coins, unlocked helicopters,
                and personal best are stored on your device and are never sent to us.
              </p>
              <p>
                The online leaderboard is the one exception, and taking part is your choice. The
                first time you open the leaderboard we create an anonymous account for you. It
                holds no email address, name, or phone number — it exists only so the board can
                tell one player's entry from another's.
              </p>
              <p>
                To appear on the board you pick a username of 3 to 16 letters, numbers, or
                underscores. It has to be unique, it is checked against a profanity filter, and it
                is public: anyone who opens the leaderboard sees it beside your best score. Please
                don't use your real name or anything else you would rather not share.
              </p>
              <p>
                Once you have claimed a username, your personal best is sent to the board: when
                you claim it, whenever you open the leaderboard, and whenever a run beats it. We
                store that score along with the distance and duration of the run behind it and
                when it was set. Runs that don't beat your best are never sent, and if you never
                claim a username, nothing about your play leaves your device.
              </p>
              <p>
                The anonymous account lives only on your device — there is no password and nothing
                to sign in with. Deleting the game loses it, and reinstalling starts a new one, so
                an entry already on the board can no longer be changed from the app.
              </p>
            </>
          ) : (
            <p>
              {gameName} does not currently collect any personal information. Your game progress,
              settings, and high scores are stored locally on your device only and are never
              transmitted to us or any third party. No account, sign-in, or personal details are
              required to play.
            </p>
          )}
          {hasLocalReminders && (
            <>
              <h3>Reminders</h3>
              <p>
                If you turn on the daily reminder in Settings › Daily, the game asks your device for
                permission to show notifications and schedules them on the device. Nothing is sent
                anywhere: there is no push server, each reminder is created and delivered entirely
                by your own device, and we learn nothing about whether you saw or opened one. The
                game never asks for this permission until you turn the reminder on, and declining
                leaves the game unaffected.
              </p>
            </>
          )}
        </section>

        {isOnline && (
          <section>
            <h2>{next()}. Why We Use Your Information (Legal Bases)</h2>
            <p>UK and EU data protection law requires a legal basis for each use of your data:</p>
            <ul>
              <li>
                <strong>To provide the game you asked for (contract):</strong> your account, username
                and avatar, friends and room invites, the games you play, your coins, gems and items
                {hasInAppPurchases ? ', your purchases' : ''}, and saving your account if you choose
                to.
              </li>
              <li>
                <strong>Our legitimate interests:</strong>{' '}
                {joinList(
                  [
                    'keeping accounts secure and the game fair (sign-in records' +
                      (hasInstallAttribution ? ' and the device check for invite rewards)' : ')'),
                    hasCrashReporting ? 'finding and fixing errors (error reports)' : '',
                    hasCountryFlags ? 'showing your country flag, which you can turn off' : '',
                    hasInstallAttribution ? 'seeing which links bring players to the game' : '',
                    hasOfflinePlayCounts ? 'counting offline games anonymously' : '',
                  ].filter(Boolean),
                )}
                . We use only what these need, and they do not override your rights.
              </li>
              {(hasPushNotifications || hasAds || hasOptInAnalytics) && (
                <li>
                  <strong>Your consent:</strong>{' '}
                  {joinList(
                    [
                      hasPushNotifications ? 'notifications' : '',
                      hasAds ? 'personalized ads (where you allow them)' : '',
                      hasOptInAnalytics ? `the optional Help improve ${gameName} events` : '',
                    ].filter(Boolean),
                  )}
                  . You can withdraw consent at any time in the game or in your device settings, as
                  described under "Your Rights and Choices". Withdrawing does not affect what was
                  done before.
                </li>
              )}
            </ul>
          </section>
        )}

        <section>
          <h2>{next()}. Third-Party Services</h2>
          {isOnline ? (
            <>
              <p>
                {gameName} uses Supabase, a third-party backend and database provider, to store the
                account, profile, friend, room-invite, currency, and entitlement data described
                above, and to synchronize real-time game state between players.
              </p>
              {hasPushNotifications && (
                <p>
                  Notifications are delivered through Expo's push notification service, which hands
                  the message to Apple's or Google's notification system for delivery to your
                  device. Expo receives the push token and the contents of the notification (for
                  example, that a named player has invited you to a room). No other account data is
                  shared with them.
                </p>
              )}
              {hasInAppPurchases && (
                <p>
                  Optional in-app purchases (gem packs) are processed by the Apple App Store or
                  Google Play and managed through RevenueCat, a purchase-infrastructure provider.
                  Your payment is handled entirely by the app store — we never receive or store your
                  card or payment details. RevenueCat receives the purchase receipt and an
                  app-assigned account identifier so the purchase can be credited to your account.
                </p>
              )}
              {hasAds && (
                <>
                  <p>
                    {gameName} shows ads through Google AdMob. To do this, AdMob and Google may
                    collect and process your device's advertising identifier, your approximate
                    location (worked out from your IP address), and limited device, network, and usage
                    information to select, deliver, cap, and measure ads and to
                    detect invalid activity. Depending on your consent and settings, ads may be
                    personalized (interest-based) or non-personalized.
                  </p>
                  <p>
                    In the UK and EEA we present Google's consent form (via Google's User Messaging
                    Platform) before ads are requested, and on iOS the system App Tracking
                    Transparency prompt asks whether apps may track you. You can change these
                    choices at any time (see "Your Rights and Choices").
                  </p>
                </>
              )}
              {hasCrashReporting && (
                <p>
                  When the game crashes or a feature fails, it sends an error report to Sentry, an
                  error-monitoring service, so we can find and fix the problem. A report contains
                  the technical details of the error, the app version, your device's model and
                  operating system, and your anonymous account identifier, so we can tell whether
                  a problem hit one player or many. It does not contain your username, chat, email
                  address or IP address; Sentry works out an approximate country from the
                  connection and keeps only that.
                </p>
              )}
              <p>
                You can review each provider's privacy practices:{' '}
                <a href="https://supabase.com/privacy" target="_blank" rel="noreferrer">Supabase</a>
                {hasCrashReporting && (
                  <>
                    ,{' '}
                    <a href="https://sentry.io/privacy/" target="_blank" rel="noreferrer">Sentry</a>
                  </>
                )}
                {hasPushNotifications && (
                  <>
                    ,{' '}
                    <a href="https://expo.dev/privacy" target="_blank" rel="noreferrer">Expo</a>
                  </>
                )}
                {hasAds && (
                  <>
                    ,{' '}
                    <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">
                      Google / AdMob
                    </a>
                  </>
                )}
                {hasInAppPurchases && (
                  <>
                    ,{' '}
                    <a href="https://www.revenuecat.com/privacy" target="_blank" rel="noreferrer">
                      RevenueCat
                    </a>
                  </>
                )}
                .
              </p>
            </>
          ) : isSync ? (
            <>
              <p>
                {gameName} uses Supabase, a third-party backend and database provider, to host the
                anonymous accounts, the results described above, and the daily leaderboard. The
                database is hosted in the United States (Supabase's US East region), so if you play
                from the UK or the EU your results are transferred there. Supabase's data processing
                agreement protects that transfer with the standard contractual clauses UK and EU
                data protection law provides for it.
              </p>
              <p>
                Nothing else leaves the game. {gameName} contains no advertising, no analytics or
                tracking services, and no in-app purchases.
              </p>
              <p>
                You can review Supabase's privacy practices:{' '}
                <a href="https://supabase.com/privacy" target="_blank" rel="noreferrer">Supabase</a>.
              </p>
            </>
          ) : isLeaderboard ? (
            <>
              <p>
                {gameName} uses Supabase, a third-party backend and database provider, to host the
                leaderboard, the anonymous account behind it, and the server-side checks that
                validate a submitted score.
              </p>
              <p>
                Nothing else leaves the game. {gameName} contains no advertising, no analytics or
                tracking services, and no in-app purchases — the coins and helicopters in the shop
                are earned by playing and are held on your device.
              </p>
              <p>
                You can review Supabase's privacy practices:{' '}
                <a href="https://supabase.com/privacy" target="_blank" rel="noreferrer">Supabase</a>.
              </p>
            </>
          ) : (
            <p>
              {gameName} does not currently integrate any third-party advertising, analytics, or
              tracking services. Should we introduce services such as advertising (for example,
              Google AdMob) or analytics in a future update, we will update this policy in advance
              of that change, and the current version will always be published at this page.
            </p>
          )}
        </section>

        <section>
          <h2>{next()}. Children's Privacy</h2>
          {isOnline ? (
            <p>
              {gameName} is not directed to children under 13 (or the minimum age required in your
              country), and we do not knowingly collect personal information from children beyond
              the self-chosen username and avatar described above.
              {hasAds
                ? ' Advertising is provided by Google AdMob; we do not knowingly enable personalized' +
                  ' (interest-based) advertising for children.'
                : ''}{' '}
              We take appropriate steps to comply with applicable children's privacy laws, including
              COPPA and UK data protection requirements, for the information we collect.
            </p>
          ) : isSync ? (
            <p>
              {gameName} is not directed to children under 13 (or the minimum age required in your
              country). A player never enters any information: the account is anonymous, its name
              is generated, and the only data stored is the game results described above. There
              is no advertising in the game. We take appropriate steps to comply with applicable
              children's privacy laws, including COPPA and UK data protection requirements, for
              the information we collect.
            </p>
          ) : isLeaderboard ? (
            <p>
              {gameName} is not directed to children under 13 (or the minimum age required in your
              country). The only thing a player can provide is a self-chosen leaderboard username,
              which is checked against a profanity filter before it is accepted, and playing
              without one collects nothing at all. There is no advertising in the game. We take
              appropriate steps to comply with applicable children's privacy laws, including COPPA
              and UK data protection requirements, for the information we collect.
            </p>
          ) : (
            <p>
              {gameName} does not knowingly collect any personal information from children or any
              other user, regardless of age. If we introduce any data collection in the future, we
              will take appropriate steps to comply with applicable children's privacy laws,
              including COPPA and UK data protection requirements.
            </p>
          )}
        </section>

        <section>
          <h2>{next()}. Data Security</h2>
          {isOnline ? (
            <p>
              Account, profile, friend, room-invite, currency, and entitlement data is protected
              using Supabase's row-level security, which restricts each player to their own data
              and the game state they are actively part of.
              {hasPushNotifications
                ? ' Push tokens are stored so that only our server can read them — no other player' +
                  ' can see or send to your device.'
                : ''}
              {hasInAppPurchases
                ? ' Payments are handled by the Apple App Store or Google Play and are never' +
                  ' processed on our servers.'
                : ''}{' '}
              Everything sent between the game and our servers is encrypted in transit (HTTPS/TLS),
              and Supabase encrypts the stored data at rest (AES-256). Our database is hosted in
              Supabase's Frankfurt, Germany region, in the EU. We follow reasonable security
              practices in how we develop and maintain the app.
            </p>
          ) : isSync ? (
            <p>
              Your results are protected by Supabase's row-level security, which lets each account
              read and write only its own results. The daily leaderboard is served by a single
              function that returns the day's top 100 — player names, moves, and times, along with
              the anonymous identifier the game uses to highlight your own row — and only to
              players of the game. There are no payments anywhere in the game, so we hold no
              payment details of any kind. We follow reasonable security practices in how we
              develop and maintain the app.
            </p>
          ) : isLeaderboard ? (
            <p>
              The leaderboard is protected by Supabase's row-level security. The board is public to
              read — usernames and best scores, nothing more — and no client can write to it
              directly: every score goes through a server-side function that checks which account
              is submitting and rejects runs that aren't physically possible. There are no payments
              anywhere in the game, so we hold no payment details of any kind. We follow reasonable
              security practices in how we develop and maintain the app.
            </p>
          ) : (
            <p>
              Because {gameName} stores data locally on your device rather than on our servers,
              your game data remains under your control at all times. We still follow reasonable
              security practices in how we develop and maintain the app.
            </p>
          )}
        </section>

        {(isOnline || isLeaderboard || isSync) && (
          <section>
            <h2>{next()}. How Long We Keep Your Data</h2>
            {isSync && (
              <>
                <p>
                  Your anonymous account, your level results, and your daily results are kept until
                  you delete them. Your settings and hints live only on your device and go with the
                  game when you delete it.
                </p>
                <p>
                  To delete them yourself, open Settings › Delete my data in the game. It deletes
                  your anonymous account and every result stored with it from our servers, then
                  clears your progress on the device.
                </p>
                <p>
                  If you no longer have the game installed, email{' '}
                  <a href={`mailto:${contactEmail}`}>{contactEmail}</a> with the player name shown
                  for you on the daily leaderboard. That name is the only way to tell us which
                  anonymous account is yours, because there is no sign-in behind it.
                </p>
              </>
            )}
            {isLeaderboard && (
              <>
                <p>
                  Your leaderboard entry — the username, the best score, and the distance and
                  duration of the run behind it — stays on the board until you ask us to remove it.
                  Everything else lives on your device and goes with the game when you delete it.
                </p>
                <p>
                  To have an entry and its username removed, email{' '}
                  <a href={`mailto:${contactEmail}`}>{contactEmail}</a> with the username
                  as it appears on the board. There is no sign-in behind a leaderboard name, so
                  tell us the rank you appear at as well if you still have the game installed —
                  that is how we check the entry is yours before deleting it.
                  {deleteAccountPath && (
                    <>
                      {' '}Our <a href={deleteAccountPath}>data deletion page</a> sets out the
                      steps, what is deleted, and what is kept afterwards. The game links to it
                      from Settings › Delete my leaderboard data.
                    </>
                  )}
                </p>
              </>
            )}
            {isOnline && (
              <>
                <p>
                  Your account and the profile, friend, currency, and entitlement data attached to it
                  are kept until you delete your account or ask us to delete them. That includes the
                  record of your coin and gem transactions and any purchases, which we keep for as long
                  as the account exists so we can answer a question about where a balance went.
                </p>
                <p>
                  Match data is kept only as long as it is useful, and is then deleted automatically:
                  individual moves are removed 24 hours after they are played, finished games 7 days
                  after they end, and a game abandoned part-way through is cleared a day after the last
                  move (any entry stake is refunded when that happens). Rooms nobody started go sooner —
                  within 15 minutes for a quick match, and within a day for a private room. The record
                  of a rewarded ad you chose to watch is removed after 7 days.
                  {hasPushNotifications
                    ? ' A push token is removed as soon as you turn notifications off, when your device' +
                      ' reports that it no longer accepts them, or with your account.'
                    : ''}
                  {hasOptInAnalytics
                    ? ' Gameplay events recorded with Help improve turned on are deleted after 90 days,' +
                      ' when you turn the setting off, or with your account.'
                    : ''}
                  {hasCrashReporting ? ' Error reports are kept by Sentry for up to 90 days.' : ''}
                </p>
                <p>
                  You can delete your account inside the game, at the bottom of Settings (in older
                  versions, at the bottom of the Account screen). This removes the account and the
                  data linked to it.
                  {deleteAccountPath && (
                    <>
                      {' '}Our <a href={deleteAccountPath}>account deletion page</a> sets out the steps,
                      what is deleted, and what is kept afterwards.
                </>
              )}
            </p>
              </>
            )}
          </section>
        )}

        <section>
          <h2>{next()}. Your Rights and Choices</h2>
          <p>Under UK and EU data protection law, you have the right to:</p>
          <ul>
            <li>Request access to any personal data we hold about you</li>
            <li>Request correction of inaccurate data</li>
            <li>
              Request deletion of your data
              {isOnline
                ? ', including your account, saved email, profile, friend connections, currency balances, and room invites'
                : ''}
              {isLeaderboard ? ', including your leaderboard entry and the username on it' : ''}
              {isSync ? ', including your anonymous account and the results stored with it' : ''}
            </li>
            <li>Object to processing of your data</li>
            <li>Request data portability</li>
          </ul>
          {isOnline && (
            <p>
              To use any of these rights, email{' '}
              <a href={`mailto:${contactEmail}`}>{contactEmail}</a>; we answer within one month.
              You also have the right to
              complain to the UK Information Commissioner's Office (
              <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noreferrer">
                ico.org.uk
              </a>
              ) or the data protection authority where you live.
            </p>
          )}
          {isLeaderboard && (
            <p>
              For the leaderboard, email{' '}
              <a href={`mailto:${contactEmail}`}>{contactEmail}</a> with your username to
              exercise any of these. The game itself has no way to edit or remove an entry once the
              username is claimed, so this is the route — we answer within 30 days.
            </p>
          )}
          {hasPushNotifications && (
            <p>
              You can turn notifications off at any time in the game under Settings › Invites
              (Settings › Notifications in older versions), or in your device's notification
              settings. Doing it in the game also deletes the push token we hold for that device.
            </p>
          )}
          {hasOptInAnalytics && (
            <p>
              You can turn Settings › Help improve on or off at any time. Turning it off deletes the gameplay events already recorded for your account.
            </p>
          )}
          {hasLocalReminders && (
            <p>
              You can turn the daily reminder off at any time in the game under Settings › Daily,
              which cancels every reminder it has scheduled, or block the game's notifications in
              your device's settings.
            </p>
          )}
          {hasAds && (
            <p>
              You can also control ad personalization at any time: on iOS, through Settings ›
              Privacy &amp; Security › Tracking (App Tracking Transparency); on Android, by resetting
              or deleting your advertising ID in your device settings; and, in the UK and EEA, by
              reopening the in-app consent options. Choosing non-personalized ads does not remove
              ads — it makes them non-interest-based.
            </p>
          )}
        </section>

        <section>
          <h2>{next()}. Changes to This Policy</h2>
          <p>
            We may update this privacy policy from time to time — for example, if we change the
            third-party services {gameName} uses. We will post any changes on this page with an
            updated "Last updated" date.
          </p>
        </section>

        <section>
          <h2>{next()}. Contact Us</h2>
          <p>If you have any questions about this privacy policy, please contact us at:</p>
          <div className="contact-info">
            <p><strong>Bishal Aryal, trading as Biszaal Tech</strong></p>
            <p>Email: {contactEmail}</p>
          </div>
        </section>
      </div>
    </main>
  );
};

export default GamePrivacyPolicy;
