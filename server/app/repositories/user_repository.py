from app.db.models import User
from app.repositories.core import Repository


class UserRepository(Repository):
    def get_or_create_default(self, user_id: int = 1) -> User:
        user = self.db.query(User).filter(User.id == user_id).first()
        if not user:
            user = User(id=user_id)
            self.db.add(user)
            self.db.commit()
            self.db.refresh(user)
        return user

    def update_profile(self, user_id: int, updates: dict) -> User:
        user = self.get_or_create_default(user_id)
        for k, v in updates.items():
            setattr(user, k, v)
        self.db.commit()
        self.db.refresh(user)
        return user
