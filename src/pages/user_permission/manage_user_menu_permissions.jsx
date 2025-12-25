import React, { useEffect, useState } from "react";
import Std_Sidebar from "../../layouts/sidebar.jsx";
import Navbar from "../../layouts/navbar.jsx";
import "../../assets/styles/dashboard.css";
import { menus_list_role_api, menus_list_user_api, role_list_api, users_list_role_api, menus_creation_user_api } from "../../apiServices/apiConfig.js";
import { ListChecks, Save, Cog, List, ArrowLeft } from "lucide-react";
import { toast } from "react-toastify";
import { toastSuccess, toastError } from "../../utils/toastUtils.js";

const Manage_User_Menu_Permissions = () => {
  const [isToggled, setIsToggled] = useState(false);
  const [selectedRole, setSelectedRole] = useState("");
  const [selectedUser, setSelectedUser] = useState("");
  const [listRoles, setListRoles] = useState([]);
  const [users, setUsers] = useState([]);
  const [hierarchicalMenus, setHierarchicalMenus] = useState([]);
  const [selectedMenuIds, setSelectedMenuIds] = useState(new Set());
  const [loading, setLoading] = useState(false);

  const toggleSidebar = () => setIsToggled((prev) => !prev);

  // Organize menus hierarchically
  const organizeMenusHierarchically = (menuData) => {
    if (!menuData) return [];
    return menuData.map(mainMenu => ({
      id: mainMenu._id,
      title: mainMenu.title,
      icon: mainMenu.icon,
      route: mainMenu.route,
      functionalities: mainMenu.functionalities || [],
      hasChildren: (mainMenu.submenus && mainMenu.submenus.length > 0),
      submenus: (mainMenu.submenus || []).map(submenu => ({
        id: submenu._id,
        title: submenu.title,
        icon: submenu.icon,
        route: submenu.route,
        functionalities: submenu.functionalities || [],
        parentId: mainMenu._id,
        hasChildren: (submenu.branches && submenu.branches.length > 0),
        branches: (submenu.branches || []).map(branch => ({
          id: branch._id,
          title: branch.title,
          icon: branch.icon,
          route: branch.route,
          functionalities: branch.functionalities || [],
          parentId: submenu._id,
          grandParentId: mainMenu._id
        }))
      }))
    }));
  };

  // Check if menu is selected
  const isMenuSelected = (menuId) => {
    return selectedMenuIds.has(menuId?.toString());
  };

  // Get all children IDs
  const getAllChildrenIds = (menuId, menuType) => {
    const childIds = [];
    
    if (menuType === 'main') {
      hierarchicalMenus.forEach(mainMenu => {
        if (mainMenu.id === menuId) {
          (mainMenu.submenus || []).forEach(submenu => {
            childIds.push(submenu.id?.toString());
            (submenu.branches || []).forEach(branch => {
              childIds.push(branch.id?.toString());
            });
          });
        }
      });
    } else if (menuType === 'sub') {
      hierarchicalMenus.forEach(mainMenu => {
        (mainMenu.submenus || []).forEach(submenu => {
          if (submenu.id === menuId) {
            (submenu.branches || []).forEach(branch => {
              childIds.push(branch.id?.toString());
            });
          }
        });
      });
    }
    
    return childIds;
  };

  // Check if all children are unselected
  const areAllChildrenUnselected = (menuId, menuType, selectedSet) => {
    const childIds = getAllChildrenIds(menuId, menuType);
    return childIds.length > 0 && childIds.every(childId => !selectedSet.has(childId));
  };

  // Handle menu selection with parent-child logic
  const handleMenuSelection = (menuId, menuType, parentId = null, grandParentId = null) => {
    const newSelectedMenus = new Set(selectedMenuIds);
    const menuIdStr = menuId?.toString();

    if (newSelectedMenus.has(menuIdStr)) {
      // Uncheck: remove menu and all children
      newSelectedMenus.delete(menuIdStr);
      const childIds = getAllChildrenIds(menuId, menuType);
      childIds.forEach(childId => newSelectedMenus.delete(childId));

      // Uncheck parent if all siblings are unchecked
      if (menuType === 'branch' && parentId) {
        if (areAllChildrenUnselected(parentId, 'sub', newSelectedMenus)) {
          newSelectedMenus.delete(parentId?.toString());
          
          if (grandParentId && areAllChildrenUnselected(grandParentId, 'main', newSelectedMenus)) {
            newSelectedMenus.delete(grandParentId?.toString());
          }
        }
      } else if (menuType === 'sub' && grandParentId) {
        if (areAllChildrenUnselected(grandParentId, 'main', newSelectedMenus)) {
          newSelectedMenus.delete(grandParentId?.toString());
        }
      }
    } else {
      // Check: add menu and check parents
      newSelectedMenus.add(menuIdStr);
      
      if (menuType === 'branch' && parentId) {
        newSelectedMenus.add(parentId?.toString());
        if (grandParentId) {
          newSelectedMenus.add(grandParentId?.toString());
        }
      } else if (menuType === 'sub' && grandParentId) {
        newSelectedMenus.add(grandParentId?.toString());
      }
    }

    setSelectedMenuIds(newSelectedMenus);
  };

  // Fetch roles
  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const response = await role_list_api();
        if (response?.status) {
          setListRoles(response?.data);
        }
      } catch (err) {
        console.log("Error fetching roles", err);
      }
    };
    fetchRoles();
  }, []);

  // Fetch users by role
  useEffect(() => {
    if (!selectedRole) return;
    
    const fetchUsersByRole = async () => {
      try {
        const response = await users_list_role_api({ roleId: selectedRole });
        if (response?.status) {
          setUsers(response?.data);
        }
      } catch (err) {
        console.log("Error fetching users by role", err);
      }
    };
    fetchUsersByRole();
  }, [selectedRole]);

  // Fetch menus by role
  useEffect(() => {
    if (!selectedRole) return;

    const fetchMenusByRole = async () => {
      try {
        const response = await menus_list_role_api({ roleId: selectedRole });
        if (response?.success) {
          const organized = organizeMenusHierarchically(response?.data);
          setHierarchicalMenus(organized);
        }
      } catch (err) {
        console.log("Error fetching menus by role", err);
        setHierarchicalMenus([]);
      }
    };
    fetchMenusByRole();
  }, [selectedRole]);

  // Fetch user's existing menus and pre-check them
  useEffect(() => {
    if (!selectedUser || !selectedRole || !hierarchicalMenus.length) return;
    
    const fetchUserMenus = async () => {
      try {
        const formData = new FormData();
        formData.append("userId", selectedUser);
        formData.append("role_id", selectedRole);

        const response = await menus_list_user_api(formData);
        
        if (response?.data?.length > 0) {
          const menuData = response.data;
          const existingMenuIds = new Set();

          // Extract all menu IDs from user's existing menus
          menuData.forEach(menu => {
            existingMenuIds.add(menu._id?.toString());
            (menu.submenus || []).forEach(submenu => {
              existingMenuIds.add(submenu._id?.toString());
              (submenu.branches || []).forEach(branch => {
                existingMenuIds.add(branch._id?.toString());
              });
            });
          });

          setSelectedMenuIds(existingMenuIds);
        } else {
          setSelectedMenuIds(new Set());
        }
      } catch (err) {
        console.log("Error fetching user menus", err);
        setSelectedMenuIds(new Set());
      }
    };

    fetchUserMenus();
  }, [selectedUser, selectedRole, hierarchicalMenus]);

  // Reset selections when user changes
  useEffect(() => {
    if (selectedUser) {
      setSelectedMenuIds(new Set());
    }
  }, [selectedUser, selectedRole]);

  // Check if form can be submitted
  const canSubmit = () => {
    return selectedRole && selectedUser && selectedMenuIds.size > 0;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!canSubmit()) {
      // alert("Please select role, user and at least one menu");
      toastError("Please select role, user and at least one menu");
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("user_id", selectedUser);
      formData.append("role_id", selectedRole);

      // Add all selected menu IDs
      Array.from(selectedMenuIds).forEach(id => {
        formData.append("menu_ids", id);
      });

      const response = await menus_creation_user_api(formData);
      
      if (response?.success || response?.status) {
        // alert(response?.message || "Menu permissions updated successfully!");
        toastSuccess(response?.message || "Menu permissions updated successfully!");
      } else {
        // alert(response?.message || "Failed to update menu permissions");
        toastError(response?.message || "Failed to update menu permissions");
      }
    } catch (error) {
      console.error("Error updating menu permissions:", error);
      // alert("Failed to update menu permissions");
       toastError("Failed to update menu permissions");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard">
      <Navbar toggleSidebar={toggleSidebar} />
      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Std_Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container-fluid py-4 mt-3">
            <div className="d-flex justify-content-between w-100 mb-4">
              <h6 className="fw-bold">Manage User Menu Permissions</h6>
            </div>

            <div className="card shadow-sm mb-4">
              <div className="card-body p-4">
                <div className="row g-4">
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">Select Role</label>
                    <select
                      className="form-select"
                      style={{ fontSize: "14px" }}
                      value={selectedRole}
                      onChange={(e) => {
                        setSelectedRole(e.target.value);
                        setSelectedUser("");
                      }}
                    >
                      <option value="">Choose a role...</option>
                      {listRoles?.map((role) => (
                        <option key={role._id} value={role._id}>
                          {role.role_name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">Select User</label>
                    <select
                      className="form-select"
                      style={{ fontSize: "14px" }}
                      value={selectedUser}
                      onChange={(e) => setSelectedUser(e.target.value)}
                      disabled={!selectedRole}
                    >
                      <option value="">Choose a user...</option>
                      {users?.map((user) => (
                        <option key={user._id} value={user._id}>
                         {user.teacher_name ? `${user.teacher_name} [${user.teacher_email}]`
                            : '--'}

                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {selectedRole && selectedUser && (
              <>
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <h6 className="fw-semibold mb-0">Available Menus</h6>
                  <span className="badge bg-primary px-3 py-2">
                    {selectedMenuIds.size} selected
                  </span>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="menu-hierarchy-container">
                    {hierarchicalMenus.length > 0 ? (
                      hierarchicalMenus.map((mainMenu) => (
                        <div key={mainMenu.id} className="menu-level-1-container">
                          <div className={`menu-box ${isMenuSelected(mainMenu.id) ? 'selected' : ''}`}>
                            <div className="menu-box-header">
                              <input
                                type="checkbox"
                                checked={isMenuSelected(mainMenu.id)}
                                onChange={() => handleMenuSelection(mainMenu.id, 'main')}
                              />
                              <div className="menu-content">
                                <div className="menu-title">
                                  <i className={mainMenu.icon}></i>
                                  {mainMenu.title}
                                </div>
                                {mainMenu.route && (
                                  <div className="menu-route">{mainMenu.route}</div>
                                )}
                              </div>
                            </div>
                          </div>

                          {mainMenu.hasChildren && (
                            <div className="submenu-level-container">
                              {mainMenu.submenus.map((submenu) => (
                                <div key={submenu.id} className="menu-level-2-container">
                                  <div className={`menu-box ${isMenuSelected(submenu.id) ? 'selected' : ''}`}>
                                    <div className="menu-box-header">
                                      <input
                                        type="checkbox"
                                        checked={isMenuSelected(submenu.id)}
                                        onChange={() => handleMenuSelection(submenu.id, 'sub', submenu.parentId, mainMenu.id)}
                                      />
                                      <div className="menu-content">
                                        <div className="menu-title">
                                          <i className={submenu.icon}></i>
                                          {submenu.title}
                                        </div>
                                        {submenu.route && (
                                          <div className="menu-route">{submenu.route}</div>
                                        )}
                                      </div>
                                    </div>
                                  </div>

                                  {submenu.hasChildren && (
                                    <div className="branch-level-container">
                                      {submenu.branches.map((branch) => (
                                        <div key={branch.id} className="menu-level-3-container">
                                          <div className={`menu-box ${isMenuSelected(branch.id) ? 'selected' : ''}`}>
                                            <div className="menu-box-header">
                                              <input
                                                type="checkbox"
                                                checked={isMenuSelected(branch.id)}
                                                onChange={() => handleMenuSelection(branch.id, 'branch', submenu.id, mainMenu.id)}
                                              />
                                              <div className="menu-content">
                                                <div className="menu-title">
                                                  <i className={branch.icon}></i>
                                                  {branch.title}
                                                </div>
                                                {branch.route && (
                                                  <div className="menu-route">{branch.route}</div>
                                                )}
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      ))
                    ) : (
                      <div className="empty-state">
                        <h6>No menus available</h6>
                        <p className="text-muted">No menus found for the selected role.</p>
                      </div>
                    )}
                  </div>

                  <div className="text-center mt-4 pb-4">
                    <button 
                      type="submit" 
                      className="btn btn-primary btn-sm float-end"
                      disabled={!canSubmit() || loading}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2"></span>
                          Updating...
                        </>
                      ) : (
                        <>Save Menu Permissions</>
                      )}
                    </button>
                  </div>
                </form>
              </>
            )}

            {(!selectedRole || !selectedUser) && (
              <div className="empty-state">
                <h6>Get Started</h6>
                <p className="text-muted small">Select both role and user above to manage menu permissions</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .menu-hierarchy-container {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .menu-box {
          border: 1px solid #e0e0e0;
          border-radius: 8px;
          padding: 16px;
          background: white;
          box-shadow: 0 2px 4px rgba(0,0,0,0.05);
          margin-bottom: 8px;
          transition: all 0.2s ease;
        }

        .menu-box.selected {
          border-color: #0d6efd;
          background-color: #f8f9fa;
        }

        .menu-box-header {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .menu-content {
          flex: 1;
        }

        .menu-title {
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
        }

        .menu-route {
          font-size: 12px;
          color: #6c757d;
          margin-top: 4px;
        }

        input[type="checkbox"] {
          width: 18px;
          height: 18px;
          accent-color: #0d6efd;
        }

        .menu-level-1-container {
          background: #f8f9fa;
          padding: 16px;
          border-radius: 8px;
          border: 1px solid #e0e0e0;
        }

        .submenu-level-container {
          margin-top: 12px;
          margin-left: 24px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .branch-level-container {
          margin-top: 8px;
          margin-left: 24px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .empty-state {
          text-align: center;
          padding: 40px 20px;
          background: #f8f9fa;
          border-radius: 8px;
          border: 1px dashed #e0e0e0;
        }

        .badge {
          border-radius: 20px;
          font-size: 13px;
        }

        @media (max-width: 768px) {
          .submenu-level-container,
          .branch-level-container {
            margin-left: 16px;
          }
          
          .menu-box {
            padding: 12px;
          }
        }
      `}</style>
    </div>
  );
};

export default Manage_User_Menu_Permissions;