export const mapLoginResponse = (user) => ({
    userId: String(user._id),
    userUUID: user.userUUID,
    name: user.name,
    email: user.email,
    role: user.role,
});
//# sourceMappingURL=login_usecase_response_mapper.js.map