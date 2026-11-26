import { Request, Response } from "express";
import * as authService from "../services/auth.service";
import { setRefreshCookie, clearRefreshCookie, REFRESH_COOKIE_NAME } from "../utils/cookies";
import { UnauthorizedError } from "../utils/errors";

export async function registerHandler(req: Request, res: Response) {
  const { user, accessToken, refreshToken } = await authService.register(req.body);
  setRefreshCookie(res, refreshToken);
  res.status(201).json({ status: "success", data: { user, accessToken } });
}

export async function loginHandler(req: Request, res: Response) {
  const { user, accessToken, refreshToken } = await authService.login(req.body);
  setRefreshCookie(res, refreshToken);
  res.status(200).json({ status: "success", data: { user, accessToken } });
}

export async function refreshHandler(req: Request, res: Response) {
  const incomingToken = req.cookies?.[REFRESH_COOKIE_NAME];
  if (!incomingToken) {
    throw new UnauthorizedError("No refresh token provided");
  }

  const { accessToken, refreshToken } = await authService.refresh(incomingToken);
  setRefreshCookie(res, refreshToken);
  res.status(200).json({ status: "success", data: { accessToken } });
}

export async function logoutHandler(req: Request, res: Response) {
  const incomingToken = req.cookies?.[REFRESH_COOKIE_NAME];
  if (incomingToken) {
    await authService.logout(incomingToken);
  }
  clearRefreshCookie(res);
  res.status(200).json({ status: "success", data: null });
}

export async function meHandler(req: Request, res: Response) {
  const user = await authService.getUserById(req.user!.id);
  if (!user) {
    throw new UnauthorizedError("User no longer exists");
  }
  res.status(200).json({ status: "success", data: { user } });
}
