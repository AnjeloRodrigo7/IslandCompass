PS C:\Users\ACER\Desktop\html project\IslandCompass> git status
fatal: not a git repository (or any of the parent directories): .git
PS C:\Users\ACER\Desktop\html project\IslandCompass> git clone https://github.com/AnjeloRodrigo7/IslandCompass.git
Cloning into 'IslandCompass'...
remote: Enumerating objects: 372, done.
remote: Counting objects: 100% (121/121), done.
remote: Compressing objects: 100% (64/64), done.
remote: Total 372 (delta 77), reused 87 (delta 57), pack-reused 251 (from 1)
Receiving objects: 100% (372/372), 2.31 MiB | 2.60 MiB/s, done.
Resolving deltas: 100% (176/176), done.
PS C:\Users\ACER\Desktop\html project\IslandCompass> cd IslandCompass
PS C:\Users\ACER\Desktop\html project\IslandCompass\IslandCompass> git switch -c feature/trip_planner-contact
Switched to a new branch 'feature/trip_planner-contact'
PS C:\Users\ACER\Desktop\html project\IslandCompass\IslandCompass> git add .
PS C:\Users\ACER\Desktop\html project\IslandCompass\IslandCompass> git commit -m "add trip planner layout"
On branch feature/trip_planner-contact
nothing to commit, working tree clean
PS C:\Users\ACER\Desktop\html project\IslandCompass\IslandCompass> git push -u feature/trip_planner-contact
fatal: 'feature/trip_planner-contact' does not appear to be a git repository
fatal: Could not read from remote repository.

Please make sure you have the correct access rights
and the repository exists.
PS C:\Users\ACER\Desktop\html project\IslandCompass\IslandCompass> git push
fatal: The current branch feature/trip_planner-contact has no upstream branch.
To push the current branch and set the remote as upstream, use

    git push --set-upstream origin feature/trip_planner-contact

To have this happen automatically for branches without a tracking
upstream, see 'push.autoSetupRemote' in 'git help config'.

PS C:\Users\ACER\Desktop\html project\IslandCompass\IslandCompass> git push --set-upstream origin feature/trip_planner-contact 
Total 0 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To https://github.com/AnjeloRodrigo7/IslandCompass.git
   cd7a5ac..3fcfecf  feature/trip_planner-contact -> feature/trip_planner-contact
branch 'feature/trip_planner-contact' set up to track 'origin/feature/trip_planner-contact'.
PS C:\Users\ACER\Desktop\html project\IslandCompass\IslandCompass> git push                                                    
Everything up-to-date
PS C:\Users\ACER\Desktop\html project\IslandCompass\IslandCompass> git add .                                                   
PS C:\Users\ACER\Desktop\html project\IslandCompass\IslandCompass> git commit -m "add trip planner layout"                     
On branch feature/trip_planner-contact
Your branch is up to date with 'origin/feature/trip_planner-contact'.

nothing to commit, working tree clean
PS C:\Users\ACER\Desktop\html project\IslandCompass\IslandCompass> git push -u feature/trip_planner-contact                    
fatal: 'feature/trip_planner-contact' does not appear to be a git repository
fatal: Could not read from remote repository.

Please make sure you have the correct access rights
and the repository exists.
PS C:\Users\ACER\Desktop\html project\IslandCompass\IslandCompass> git add .                               
PS C:\Users\ACER\Desktop\html project\IslandCompass\IslandCompass> git commit -m "add trip planner layout" 
On branch feature/trip_planner-contact
Your branch is up to date with 'origin/feature/trip_planner-contact'.

nothing to commit, working tree clean
PS C:\Users\ACER\Desktop\html project\IslandCompass\IslandCompass> git log -n 3 --oneline
3fcfecf (HEAD -> feature/trip_planner-contact, origin/main, origin/feature/trip_planner-contact, origin/HEAD, main) Remove viewport meta tag
08579dc Refactor destination.html with updated content
6cd9d88 Add files via upload
PS C:\Users\ACER\Desktop\html project\IslandCompass\IslandCompass> C:\Users\ACER\Desktop\html project\IslandCompass\trip-planner.js
C:\Users\ACER\Desktop\html : The term 'C:\Users\ACER\Desktop\html' is not recognized as the name of a cmdlet, function, script file, or 
operable program. Check the spelling of the name, or if a path was included, verify that the path is correct and try again.
At line:1 char:1
+ C:\Users\ACER\Desktop\html project\IslandCompass\trip-planner.js
+ ~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : ObjectNotFound: (C:\Users\ACER\Desktop\html:String) [], CommandNotFoundException
    + FullyQualifiedErrorId : CommandNotFoundException
 
PS C:\Users\ACER\Desktop\html project\IslandCompass\IslandCompass> 
