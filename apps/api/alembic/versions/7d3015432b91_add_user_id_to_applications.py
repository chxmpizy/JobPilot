"""add user_id to applications

Revision ID: 7d3015432b91
Revises: 886002845bd6
Create Date: 2026-12-10 22:18:45.210570

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '7d3015432b91'
down_revision: Union[str, Sequence[str], None] = '886002845bd6'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column("applications", sa.Column("user_id", sa.Integer(), nullable=False))
    op.create_index(op.f("ix_applications_user_id"), "applications", ["user_id"], unique=False)
    op.create_foreign_key(
        "fk_applications_user_id_users",   # ← เดิมเป็น None
        "applications", "users",
        ["user_id"], ["id"],
        ondelete="CASCADE",
    )


def downgrade() -> None:
    op.drop_constraint("fk_applications_user_id_users", "applications", type_="foreignkey")  # ← เดิมเป็น None
    op.drop_index(op.f("ix_applications_user_id"), table_name="applications")
    op.drop_column("applications", "user_id")
