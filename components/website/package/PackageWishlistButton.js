"use client";

import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { axiosNormalPost } from '@/libs/axiosHelper';
import { toggleSavePackageUrl, checkIsPackageSavedUrl } from '@/routes/serviceRoutes';
import { showMessage } from '@/libs/commonHelper';

function resolveUserId(user) {
    let uid = user?.id;
    if (!uid && typeof window !== 'undefined') {
        try {
            const raw =
                localStorage.getItem('user') ||
                localStorage.getItem('user_details') ||
                localStorage.getItem('userAuth');
            if (raw) uid = JSON.parse(raw)?.id;
        } catch (e) {}
    }
    return uid;
}

export default function PackageWishlistButton({
    packageId,
    initialSaved = false,
    onSaveChange,
    className = 'm-2.5',
}) {
    const [isSaved, setIsSaved] = useState(initialSaved);
    const [saveLoading, setSaveLoading] = useState(false);
    const { user } = useSelector((state) => state.userAuth || {});

    useEffect(() => {
        if (!packageId) return;
        const uid = resolveUserId(user);
        if (uid) {
            axiosNormalPost(checkIsPackageSavedUrl, { user_id: uid, package_id: packageId })
                .then((res) => {
                    if (res && res.status) setIsSaved(!!res.is_saved);
                })
                .catch(() => {});
        }
    }, [packageId, user]);

    const handleToggleSave = async (e) => {
        e.preventDefault();
        e.stopPropagation();

        if (!packageId) return;
        const uid = resolveUserId(user);

        if (!uid) {
            showMessage('Please sign in to save packages to your wishlist.', 'info');
            return;
        }

        setSaveLoading(true);
        try {
            const res = await axiosNormalPost(toggleSavePackageUrl, {
                user_id: uid,
                package_id: packageId,
            });
            if (res && res.status) {
                setIsSaved(!!res.is_saved);
                showMessage(
                    res.msg ||
                        (res.is_saved
                            ? 'Package saved to your wishlist!'
                            : 'Package removed from saved tours.'),
                    res.is_saved ? 'success' : 'info'
                );
                if (onSaveChange) onSaveChange(packageId, !!res.is_saved);
            }
        } catch (err) {
            showMessage('Could not update saved status.', 'error');
        } finally {
            setSaveLoading(false);
        }
    };

    return (
        <button
            type="button"
            onClick={handleToggleSave}
            disabled={saveLoading}
            className={`position-absolute top-0 end-0 ${className} rounded-circle d-flex align-items-center justify-content-center border-0 shadow-sm`}
            style={{
                width: '34px',
                height: '34px',
                zIndex: 12,
                cursor: 'pointer',
                backgroundColor: 'rgba(255, 255, 255, 0.92)',
                transition: 'transform 0.2s ease-in-out',
            }}
            aria-label={isSaved ? 'Remove from wishlist' : 'Add to wishlist'}
            title={isSaved ? 'Remove from Saved Tours' : 'Save Tour Package'}
        >
            <i
                className={`fa-heart ${
                    isSaved ? 'fa-solid text-danger fs-6' : 'fa-regular text-muted fs-6'
                }`}
            ></i>
        </button>
    );
}
