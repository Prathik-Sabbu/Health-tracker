import type { DailyHealthMetrics, ReadinessResult, Profile } from '@health-tracker/shared';

// Base URL uses relative path so Vite proxy forwards /api to Fastify (port 3000)
const API_BASE = '/api';

export async function fetchHealthMetrics(date: string): Promise<DailyHealthMetrics | null> {
    try {
        const res = await fetch(`${API_BASE}/health/${date}`);
        if (!res.ok) {
            if (res.status === 404) return null;
            throw new Error(`Failed to fetch health metrics for ${date}: ${res.statusText}`);
        }
        return await res.json();
    } catch (err) {
        console.warn(`[API] Health metrics lookup error:`, err);
        return null;
    }
}

export async function fetchReadiness(date: string): Promise<ReadinessResult | null> {
    try {
        const res = await fetch(`${API_BASE}/health/${date}/readiness`);
        if (!res.ok) {
            if (res.status === 404) return null;
            throw new Error(`Failed to fetch readiness for ${date}: ${res.statusText}`);
        }
        return await res.json();
    } catch (err) {
        console.warn(`[API] Readiness lookup error:`, err);
        return null;
    }
}

export async function fetchHealthRange(startDate: string, endDate: string): Promise<DailyHealthMetrics[]> {
    try {
        const res = await fetch(`${API_BASE}/health?start=${startDate}&end=${endDate}`);
        if (!res.ok) return [];
        return await res.json();
    } catch (err) {
        console.warn(`[API] Health range lookup error:`, err);
        return [];
    }
}

export async function fetchProfile(): Promise<Profile | null> {
    try {
        const res = await fetch(`${API_BASE}/profile`);
        if (!res.ok) return null;
        return await res.json();
    } catch (err) {
        console.warn(`[API] Profile lookup error:`, err);
        return null;
    }
}