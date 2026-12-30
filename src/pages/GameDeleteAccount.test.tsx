import React from 'react';
import { render, screen } from '@testing-library/react';
import GameDeleteAccount from './GameDeleteAccount';

const renderPage = () =>
  render(
    <GameDeleteAccount
      gameName="Ludo Game"
      storeName="Ludo: Classic Board Game"
      bundleId="com.biszaal.mobile"
    />
  );

test('names the app, the store listing, and the developer', () => {
  renderPage();
  expect(
    screen.getByRole('heading', { name: 'Delete your Ludo Game account' })
  ).toBeInTheDocument();
  // Play checks the page refers to the app or developer shown on the listing.
  expect(screen.getByText(/Ludo: Classic Board Game/)).toBeInTheDocument();
  expect(screen.getByText(/com\.biszaal\.mobile/)).toBeInTheDocument();
  expect(screen.getAllByText(/Bishal Aryal, trading as Biszaal Tech/).length).toBeGreaterThan(0);
});

test('gives the in-app steps and a route for players who uninstalled', () => {
  renderPage();
  // The path a player actually walks: the gear on the home screen, then the button at the
  // bottom of Settings. Older versions have the button on the Account screen.
  expect(screen.getByText(/tap the gear at the top/i)).toBeInTheDocument();
  expect(screen.getByText(/dock along the bottom/i)).toBeInTheDocument();
  expect(screen.getAllByText('Delete account').length).toBeGreaterThan(0);
  expect(screen.getByText(/already uninstalled the game/i)).toBeInTheDocument();
  const mailto = screen.getByRole('link', { name: 'biszaaltech@gmail.com' });
  expect(mailto).toHaveAttribute('href', 'mailto:biszaaltech@gmail.com');
});

test('states what is deleted and what is retained, with periods', () => {
  renderPage();
  expect(screen.getByText(/email address and password/i)).toBeInTheDocument();
  expect(screen.getByText(/coin and gem balances/i)).toBeInTheDocument();
  // Every retained row must carry a period, or the disclosure is incomplete.
  expect(screen.getByText(/up to 7 days for a completed match/i)).toBeInTheDocument();
  expect(screen.getByText(/Up to 30 days/i)).toBeInTheDocument();
  expect(screen.getByText(/legal and tax obligations/i)).toBeInTheDocument();
});

test('links back to the privacy policy for the same game', () => {
  renderPage();
  expect(
    screen.getByRole('link', { name: 'biszaaltech.com/games/ludo/privacy' })
  ).toHaveAttribute('href', '/games/ludo/privacy');
});

test('says feedback and the first-game phone marker outlive the account, without it', () => {
  renderPage();
  expect(screen.getByText(/your account and email\s+address are removed from it/)).toBeInTheDocument();
  expect(screen.getByText(/no link to any account, so the same phone cannot receive the reward again/)).toBeInTheDocument();
});
