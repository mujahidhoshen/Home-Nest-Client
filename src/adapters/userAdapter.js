// User/Authentication API helpers
export const UserAdapter = {
  toProfile(user) {
    return {
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoURL: user.photoURL,
      emailVerified: user.emailVerified,
      createdAt: user.metadata?.creationTime,
      lastSignIn: user.metadata?.lastSignInTime
    };
  },

  toFormData(profile) {
    return {
      displayName: profile.displayName,
      photoURL: profile.photoURL
    };
  },

  isComplete(profile) {
    return profile.displayName && profile.email && profile.photoURL;
  }
};
